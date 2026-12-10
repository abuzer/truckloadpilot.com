#!/usr/bin/env bash
set -euo pipefail

# Install SSR outside the deployment SSH session so logout cannot stop it.
site_dir="$(pwd -P)"
php_binary="$(php -r 'echo PHP_BINARY;')"
service_name="truckloadpilot-ssr.service"
service_user="$(id -un)"
service_group="$(id -gn)"

if ! command -v systemctl >/dev/null || [ ! -d /run/systemd/system ]; then
  echo "A systemd service manager is required for persistent SSR on this server." >&2
  exit 1
fi

service_scope=system
service_admin=()
if [ "$(id -u)" -eq 0 ]; then
  unit_directory=/etc/systemd/system
elif command -v sudo >/dev/null && sudo -n true 2>/dev/null; then
  service_admin=(sudo -n)
  unit_directory=/etc/systemd/system
else
  # User services must survive logout. Do not silently install a session-only service.
  export XDG_RUNTIME_DIR="${XDG_RUNTIME_DIR:-/run/user/$(id -u)}"
  if ! systemctl --user show-environment >/dev/null 2>&1 ||
     [ "$(loginctl show-user "$service_user" --property=Linger --value 2>/dev/null)" != yes ]; then
    echo "SSR setup needs root/passwordless sudo, or a systemd user manager with lingering enabled." >&2
    echo "Administrator: enable lingering for the deployment user, or install the SSR service as documented in README.md." >&2
    exit 1
  fi
  service_scope=user
  unit_directory="${XDG_CONFIG_HOME:-$HOME/.config}/systemd/user"
fi

# Quote systemd values, including literal percent signs (specifier escapes).
unit_quote() {
  local value="$1"
  value="${value//%/%%}"
  value="${value//\\/\\\\}"
  value="${value//\"/\\\"}"
  printf '"%s"' "$value"
}
unit_file="$(mktemp)"
trap 'rm -f "$unit_file"' EXIT
{
  printf '[Unit]\nDescription=TruckLoad Pilot Inertia SSR\nAfter=network.target\n\n[Service]\nType=simple\n'
  if [ "$service_scope" = system ]; then
    printf 'User=%s\nGroup=%s\n' "$service_user" "$service_group"
  fi
  printf 'WorkingDirectory=%s\n' "$(unit_quote "$site_dir")"
  printf 'Environment=%s\n' "$(unit_quote "PATH=$PATH")"
  printf 'ExecStart=%s %s inertia:start-ssr\n' "$(unit_quote "$php_binary")" "$(unit_quote "$site_dir/artisan")"
  printf 'Restart=always\nRestartSec=3\nKillMode=control-group\nTimeoutStopSec=20\n'
  printf 'StandardOutput=journal\nStandardError=journal\n\n[Install]\n'
  if [ "$service_scope" = system ]; then
    printf 'WantedBy=multi-user.target\n'
  else
    printf 'WantedBy=default.target\n'
  fi
} > "$unit_file"

if [ "$service_scope" = system ]; then
  "${service_admin[@]}" install -m 0644 "$unit_file" "$unit_directory/$service_name"
  service_ctl=("${service_admin[@]}" systemctl)
else
  mkdir -p "$unit_directory"
  install -m 0644 "$unit_file" "$unit_directory/$service_name"
  service_ctl=(systemctl --user)
fi

"${service_ctl[@]}" daemon-reload
# Remove the previous un-managed renderer, if any, before starting the managed one.
"$php_binary" artisan inertia:stop-ssr --graceful
"${service_ctl[@]}" enable "$service_name"
"${service_ctl[@]}" restart "$service_name"

for ssr_attempt in {1..15}; do
  if "${service_ctl[@]}" is-active --quiet "$service_name" && "$php_binary" artisan inertia:check-ssr; then
    echo "SSR is healthy and managed by systemd ($service_scope scope)."
    exit 0
  fi
  sleep 2
done

echo "SSR failed its readiness check. Inspect: journalctl -u $service_name (add --user for a user service)." >&2
exit 1
