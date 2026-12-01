#!/bin/bash
# proxmox-serial-xterm.sh
# Ajoute un port série (serial0) aux VM Linux pour pouvoir utiliser xterm.js,
# tout en gardant l'affichage graphique actuel (noVNC reste disponible).
# Active aussi le login sur ttyS0 dans l'invité via le QEMU Guest Agent.
#
# À lancer en root sur CHAQUE nœud Proxmox (qm ne voit que les VM locales).
# Usage : ./proxmox-serial-xterm.sh [--dry-run]

set -u
DRYRUN=0
[ "${1:-}" = "--dry-run" ] && DRYRUN=1 && echo "=== MODE SIMULATION : aucune modification ==="

A_REDEMARRER=()
A_FAIRE_A_LA_MAIN=()

for vmid in $(qm list | awk 'NR>1 {print $1}'); do
    conf=$(qm config "$vmid")

    # Uniquement les VM déclarées "Linux" (ostype l26)
    grep -q '^ostype: l26' <<<"$conf" || continue

    name=$(awk '/^name:/ {print $2}' <<<"$conf")
    tag="[$vmid $name]"
    template=0
    grep -q '^template: 1' <<<"$conf" && template=1

    # 1. Port série côté Proxmox (l'affichage VGA n'est PAS modifié -> noVNC conservé)
    if grep -q '^serial0:' <<<"$conf"; then
        echo "$tag serial0 déjà présent"
    else
        echo "$tag ajout de serial0 (socket)"
        [ $DRYRUN = 0 ] && qm set "$vmid" --serial0 socket >/dev/null
        [ $template = 0 ] && A_REDEMARRER+=("$vmid $name")
    fi

    # 2. Console de login sur ttyS0 dans l'invité, via le guest agent
    if [ $template = 1 ]; then
        echo "$tag template : rien à faire dans l'invité"
    elif qm guest cmd "$vmid" ping >/dev/null 2>&1; then
        echo "$tag activation de serial-getty@ttyS0 dans l'invité"
        [ $DRYRUN = 0 ] && qm guest exec "$vmid" -- systemctl enable serial-getty@ttyS0.service >/dev/null
    else
        echo "$tag ⚠ guest agent injoignable (VM éteinte ou agent absent)"
        A_FAIRE_A_LA_MAIN+=("$vmid $name")
    fi
done

echo
if [ ${#A_REDEMARRER[@]} -gt 0 ]; then
    echo "VM à ÉTEINDRE puis DÉMARRER depuis Proxmox (un reboot invité ne suffit pas) :"
    printf '  - %s\n' "${A_REDEMARRER[@]}"
fi
if [ ${#A_FAIRE_A_LA_MAIN[@]} -gt 0 ]; then
    echo "VM où lancer à la main, dans l'invité : systemctl enable serial-getty@ttyS0.service"
    printf '  - %s\n' "${A_FAIRE_A_LA_MAIN[@]}"
fi
