/* Données des glossaires (Linux, PowerShell, Cisco). Linux et PowerShell : [catégorie, commande, ce que ça fait, à retenir].
   Cisco : [catégorie, mode, commande, ce que ça fait, à retenir]. La recherche les prend en compte automatiquement. */
window.NETKIT_GL = {
 "linux-essentiels": {
  "cisco": false,
  "rows": [
   [
    "Adresses",
    "ip a",
    "Affiche les interfaces et leurs adresses IPv4 / IPv6 (forme courte de ip addr show).",
    "La première commande à taper pour savoir où on en est."
   ],
   [
    "Adresses",
    "ip -br a",
    "Même chose en une ligne par interface : nom, état, adresses.",
    "Lecture rapide de l'état des interfaces."
   ],
   [
    "Interfaces",
    "ip link set dev <interface> up",
    "Active une interface (down pour la désactiver).",
    "Une interface DOWN n'envoie rien, même bien configurée."
   ],
   [
    "Routage",
    "ip route",
    "Table de routage IPv4 ; la ligne « default » est la passerelle.",
    "Sans route par défaut, pas d'accès hors du réseau local."
   ],
   [
    "Routage",
    "ip -6 route",
    "Table de routage IPv6.",
    "Vérifier la route par défaut IPv6 et les préfixes connus."
   ],
   [
    "Voisins",
    "ip neigh",
    "Cache ARP (IPv4) et NDP (IPv6) : adresse IP ↔ adresse MAC.",
    "Permet de voir si une machine du réseau local a répondu."
   ],
   [
    "Diagnostic",
    "ping <hôte>",
    "Teste si une machine répond (ICMP). ping -6 pour forcer IPv6.",
    "Premier test de joignabilité."
   ],
   [
    "Diagnostic",
    "traceroute <hôte>",
    "Liste les routeurs traversés jusqu'à la destination.",
    "Trouver à quel saut la communication s'arrête."
   ],
   [
    "Ports",
    "sudo ss -tulpn",
    "Ports ouverts (TCP et UDP en écoute) et programme qui utilise chacun : -t TCP, -u UDP, -l en écoute, -p programme, -n numéros.",
    "Sans sudo, la colonne du programme reste vide. 0.0.0.0 ou [::] = joignable depuis le réseau, 127.0.0.1 = seulement depuis la machine."
   ],
   [
    "DNS",
    "dig <nom>",
    "Interroge le DNS (dig AAAA pour IPv6, dig -x pour l'inverse).",
    "Distinguer une panne réseau d'une panne DNS."
   ],
   [
    "DNS",
    "cat /etc/resolv.conf",
    "Serveurs DNS utilisés par la machine.",
    "Premier réflexe quand les noms ne se résolvent plus."
   ],
   [
    "Configuration",
    "sudo nano /etc/network/interfaces",
    "Configuration réseau persistante sous Debian (ifupdown).",
    "Ce qui est fait avec « ip » seul disparaît au redémarrage."
   ],
   [
    "Configuration",
    "nmcli device status",
    "État des interfaces gérées par NetworkManager.",
    "Savoir quel outil gère l'interface avant de la modifier."
   ],
   [
    "Services",
    "systemctl status <service>",
    "État d'un service (actif, erreurs récentes).",
    "Vérifier qu'un service tourne avant de chercher plus loin."
   ],
   [
    "Services",
    "sudo systemctl restart <service>",
    "Redémarre un service ; enable pour le lancer au démarrage.",
    "Appliquer une nouvelle configuration."
   ],
   [
    "Journaux",
    "journalctl -u <service> -f",
    "Suit en direct le journal d'un service.",
    "La cause d'une erreur y est presque toujours écrite."
   ],
   [
    "Capture",
    "sudo tcpdump -i <interface> -n",
    "Affiche les paquets qui passent sur l'interface.",
    "Voir ce qui circule vraiment, sans supposer."
   ],
   [
    "Web",
    "curl -v <url>",
    "Envoie une requête HTTP et montre l'échange complet.",
    "Tester un serveur web sans navigateur."
   ],
   [
    "Accès distant",
    "ssh <utilisateur>@<hôte>",
    "Ouvre une session à distance chiffrée.",
    "L'outil d'administration à distance standard."
   ],
   [
    "Pare-feu",
    "sudo nft list ruleset",
    "Affiche toutes les règles nftables chargées.",
    "Vérifier qu'un pare-feu ne bloque pas le flux testé."
   ],
   [
    "Système",
    "hostnamectl",
    "Nom de la machine et informations système.",
    "Identifier la machine sur laquelle on travaille."
   ],
   [
    "Utilisateurs",
    "getent passwd",
    "Liste tous les comptes : locaux, et ceux de l'annuaire (LDAP, AD) si la machine y est reliée. Format login:x:UID:GID:nom:dossier:shell.",
    "Les vrais utilisateurs ont un UID ≥ 1000 ; en dessous, ce sont des comptes système."
   ],
   [
    "Utilisateurs",
    "who",
    "Utilisateurs connectés en ce moment (console, SSH).",
    "Voir qui est sur la machine avant de la redémarrer."
   ],
   [
    "Utilisateurs",
    "id <utilisateur>",
    "UID, GID et groupes d'un compte.",
    "Vérifier qu'un compte est bien dans le groupe sudo (Debian) ou wheel (Fedora, Rocky)."
   ]
  ]
 },
 "linux-utiles": {
  "cisco": false,
  "rows": [
   [
    "Adresses",
    "sudo ip addr add 192.168.1.10/24 dev <interface>",
    "Ajoute une adresse (temporaire, perdue au redémarrage)."
   ],
   [
    "Adresses",
    "sudo ip addr del 192.168.1.10/24 dev <interface>",
    "Retire une adresse."
   ],
   [
    "Adresses",
    "sudo ip -6 addr add fd00::10/64 dev <interface>",
    "Ajoute une adresse IPv6."
   ],
   [
    "Interfaces",
    "ip -s link show <interface>",
    "Statistiques : paquets, erreurs, pertes."
   ],
   [
    "Interfaces",
    "ethtool <interface>",
    "Vitesse, duplex et état physique du lien."
   ],
   [
    "Interfaces",
    "ip link show",
    "Interfaces, adresses MAC et MTU."
   ],
   [
    "Interfaces",
    "ip -br link",
    "Toutes les cartes réseau, même celles qui ne sont pas configurées, une par ligne : nom, état (UP, DOWN), MAC. Pratique pour trouver eno2, eno3… sur un serveur à plusieurs ports."
   ],
   [
    "Interfaces",
    "ethtool <interface> | grep \"Link detected\"",
    "Dit si un câble est branché et relié à quelque chose (yes / no). Sert à repérer quel port physique correspond à quel nom."
   ],
   [
    "Interfaces",
    "sudo ip link set <interface> up",
    "Allume la carte tout de suite, sans adresse (temporaire, perdu au redémarrage). down pour l'éteindre."
   ],
   [
    "Interfaces",
    "sudo ifup <interface>",
    "Debian (ifupdown) : monte l'interface avec sa configuration de /etc/network/interfaces (adresse, passerelle). Il faut d'abord y avoir écrit un bloc iface <interface>."
   ],
   [
    "Interfaces",
    "sudo ifdown <interface>",
    "Debian (ifupdown) : descend l'interface proprement. ifdown puis ifup pour appliquer une modification du fichier."
   ],
   [
    "Routage",
    "sudo ip route add default via 192.168.1.1",
    "Ajoute une passerelle par défaut (temporaire)."
   ],
   [
    "Routage",
    "sudo ip route add 10.0.0.0/8 via 192.168.1.254",
    "Ajoute une route statique."
   ],
   [
    "Routage",
    "ip route get 8.8.8.8",
    "Montre quelle route et quelle adresse source seraient utilisées."
   ],
   [
    "Routage",
    "sudo sysctl -w net.ipv4.ip_forward=1",
    "Active le routage IPv4 (la machine devient routeur)."
   ],
   [
    "Voisins",
    "sudo ip neigh flush dev <interface>",
    "Vide le cache ARP / NDP de l'interface."
   ],
   [
    "Voisins",
    "ip -6 neigh show",
    "Cache de voisins IPv6 avec les états (REACHABLE, STALE…)."
   ],
   [
    "Voisins",
    "ping -6 ff02::1%<interface>",
    "Fait répondre toutes les machines IPv6 du lien."
   ],
   [
    "Voisins",
    "arping -I <interface> 192.168.1.1",
    "Teste une machine au niveau ARP (couche 2)."
   ],
   [
    "Diagnostic",
    "mtr <hôte>",
    "Traceroute en continu avec les pertes à chaque saut."
   ],
   [
    "Diagnostic",
    "tracepath <hôte>",
    "Traceroute sans root, indique aussi la MTU du chemin."
   ],
   [
    "Diagnostic",
    "ping -M do -s 1472 <hôte>",
    "Teste si un paquet de 1500 octets passe sans fragmentation."
   ],
   [
    "Diagnostic",
    "nc -zv <hôte> <port>",
    "Vérifie si un port TCP est ouvert (netcat-openbsd ; -6 pour IPv6)."
   ],
   [
    "Découverte",
    "nmap -sn 192.168.1.0/24",
    "Liste les machines actives d'un réseau."
   ],
   [
    "Découverte",
    "nmap -p 22,80,443 <hôte>",
    "Teste l'état de ports précis."
   ],
   [
    "Ports",
    "ss -s",
    "Résumé du nombre de connexions par état."
   ],
   [
    "Ports",
    "sudo ss -tulpn | grep :<port>",
    "Qui écoute sur un port précis (ex. grep :80)."
   ],
   [
    "Ports",
    "sudo ss -tnp",
    "Connexions TCP établies en ce moment, avec le programme de chaque côté local."
   ],
   [
    "Ports",
    "sudo netstat -tulpn",
    "Ancienne commande équivalente à ss -tulpn (paquet net-tools), encore présente sur les vieux systèmes."
   ],
   [
    "Ports",
    "sudo lsof -i :80",
    "Quel programme utilise le port 80."
   ],
   [
    "DNS",
    "host <nom>",
    "Résolution DNS simple (A, AAAA, MX)."
   ],
   [
    "DNS",
    "getent hosts <nom>",
    "Résolution comme le système (/etc/hosts puis DNS)."
   ],
   [
    "DNS",
    "resolvectl status",
    "Serveurs DNS par interface (systemd-resolved)."
   ],
   [
    "Configuration",
    "sudo nmcli con mod <connexion> ipv4.addresses 192.168.1.10/24 ipv4.method manual",
    "Adresse fixe avec NetworkManager."
   ],
   [
    "Configuration",
    "sudo netplan apply",
    "Applique la configuration Netplan (Ubuntu)."
   ],
   [
    "Configuration",
    "networkctl status",
    "État des interfaces gérées par systemd-networkd."
   ],
   [
    "Configuration",
    "sudo sysctl --system",
    "Recharge les fichiers de /etc/sysctl.d/."
   ],
   [
    "Capture",
    "sudo tcpdump -i <interface> -n -w capture.pcap",
    "Enregistre une capture lisible dans Wireshark."
   ],
   [
    "Capture",
    "sudo tcpdump -i <interface> -n icmp6",
    "Ne capture que l'ICMPv6 (filtre : icmp, port 53, host…)."
   ],
   [
    "Capture",
    "tcpdump -n -vv -r capture.pcap",
    "Relit une capture en détail."
   ],
   [
    "Pare-feu",
    "sudo nft -c -f /etc/nftables.conf",
    "Vérifie un fichier de règles sans l'appliquer."
   ],
   [
    "Pare-feu",
    "sudo iptables -L -n -v",
    "Règles iptables (ancien système) avec compteurs."
   ],
   [
    "Pare-feu",
    "sudo nft flush ruleset",
    "Efface toutes les règles nftables (toutes les tables)."
   ],
   [
    "Pare-feu",
    "sudo nft delete table inet <table>",
    "Supprime une table et ses chaînes."
   ],
   [
    "Transfert",
    "scp fichier <utilisateur>@<hôte>:/chemin/",
    "Copie un fichier par SSH."
   ],
   [
    "Transfert",
    "rsync -av dossier/ <utilisateur>@<hôte>:/chemin/",
    "Synchronise un dossier (ne copie que les différences)."
   ],
   [
    "Performance",
    "iperf3 -s  puis  iperf3 -c <serveur>",
    "Mesure le débit entre deux machines."
   ],
   [
    "Matériel",
    "lspci | grep -i ether",
    "Cartes réseau présentes."
   ],
   [
    "Journaux",
    "sudo dmesg | grep -i <interface>",
    "Messages du noyau sur l'interface (lien, erreurs, DAD)."
   ],
   [
    "Utilisateurs",
    "awk -F: '$3>=1000 && $3<65534 {print $1}' /etc/passwd",
    "Seulement les comptes humains locaux (UID ≥ 1000, sans nobody)."
   ],
   [
    "Utilisateurs",
    "getent group <groupe>",
    "Membres d'un groupe (ex. getent group sudo)."
   ],
   [
    "Utilisateurs",
    "w",
    "Qui est connecté, depuis où, et ce qu'il fait."
   ],
   [
    "Utilisateurs",
    "last -n 10",
    "Les 10 dernières connexions : qui, d'où, quand."
   ],
   [
    "Utilisateurs",
    "pveum user list",
    "Comptes Proxmox VE (realms pam, pve, LDAP…). Sur un nœud PVE, en root."
   ],
   [
    "Utilisateurs",
    "proxmox-backup-manager user list",
    "Comptes du Proxmox Backup Server (ex. entreprise@pbs). Sur le PBS, en root."
   ]
  ]
 },
 "cisco-essentiels": {
  "cisco": true,
  "rows": [
   [
    "Modes",
    "Router>",
    "enable",
    "Passe en mode privilégié (invite #).",
    "Presque toutes les commandes show demandent ce mode."
   ],
   [
    "Modes",
    "Router#",
    "configure terminal",
    "Entre en configuration globale (conf t).",
    "Toute modification commence ici."
   ],
   [
    "Modes",
    "(config)#",
    "end",
    "Revient directement en mode privilégié (exit remonte d'un niveau).",
    "Se repérer dans les niveaux de configuration."
   ],
   [
    "Sauvegarde",
    "Router#",
    "copy running-config startup-config",
    "Enregistre la configuration (équivaut à write memory).",
    "Sans ça, tout est perdu au redémarrage."
   ],
   [
    "Vérification",
    "Router#",
    "show running-config",
    "Configuration active en mémoire.",
    "Vérifier ce qui est réellement configuré."
   ],
   [
    "Vérification",
    "Router#",
    "show ip interface brief",
    "Interfaces, adresses IPv4, état up/down.",
    "La commande la plus utilisée pour un état rapide."
   ],
   [
    "Vérification",
    "Router#",
    "show ipv6 interface brief",
    "Même chose en IPv6.",
    "Vérifier lien local et adresses IPv6."
   ],
   [
    "Base",
    "(config)#",
    "hostname R1",
    "Nomme l'équipement.",
    "Savoir sur quel équipement on est."
   ],
   [
    "Interfaces",
    "(config)#",
    "interface g0/0",
    "Entre dans la configuration d'une interface.",
    "Point de départ de tout adressage."
   ],
   [
    "Interfaces",
    "(config-if)#",
    "ip address 192.168.1.1 255.255.255.0",
    "Adresse IPv4 de l'interface.",
    "Les adresses s'écrivent avec un masque, pas en /24."
   ],
   [
    "Interfaces",
    "(config-if)#",
    "no shutdown",
    "Active l'interface.",
    "Les interfaces de routeur sont éteintes par défaut."
   ],
   [
    "IPv6",
    "(config)#",
    "ipv6 unicast-routing",
    "Active le routage IPv6 et l'envoi d'annonces de routeur.",
    "Sans elle, le routeur ne route pas l'IPv6."
   ],
   [
    "IPv6",
    "(config-if)#",
    "ipv6 address 2001:db8:1::1/64",
    "Adresse IPv6 de l'interface.",
    "IPv6 s'écrit avec la longueur de préfixe."
   ],
   [
    "Routage",
    "Router#",
    "show ip route",
    "Table de routage (C = connecté, S = statique, O = OSPF).",
    "Comprendre par où partent les paquets."
   ],
   [
    "Routage",
    "(config)#",
    "ip route 0.0.0.0 0.0.0.0 192.168.1.254",
    "Route par défaut statique.",
    "Indispensable pour sortir vers Internet."
   ],
   [
    "VLAN",
    "Switch#",
    "show vlan brief",
    "VLAN existants et ports affectés.",
    "Vérifier dans quel VLAN est un port."
   ],
   [
    "VLAN",
    "(config)#",
    "vlan 10  puis  name COMPTA",
    "Crée un VLAN et le nomme.",
    "Un VLAN = un domaine de diffusion séparé."
   ],
   [
    "VLAN",
    "(config-if)#",
    "switchport mode access  puis  switchport access vlan 10",
    "Met un port dans un VLAN (port pour un poste).",
    "Configuration type d'un port utilisateur."
   ],
   [
    "VLAN",
    "(config-if)#",
    "switchport mode trunk",
    "Port qui transporte plusieurs VLAN (entre switchs, vers le routeur).",
    "Sans trunk, les VLAN ne passent pas entre équipements."
   ],
   [
    "Commutation",
    "Switch#",
    "show mac address-table",
    "Table MAC : quelle adresse est derrière quel port.",
    "Retrouver où est branchée une machine."
   ],
   [
    "Sécurité",
    "(config)#",
    "enable secret <motdepasse>",
    "Mot de passe chiffré du mode privilégié.",
    "Protection minimale de tout équipement."
   ],
   [
    "Accès distant",
    "(config-line)#",
    "line vty 0 4  puis  transport input ssh  et  login local",
    "Accès distant en SSH avec comptes locaux.",
    "Telnet circule en clair : on utilise SSH."
   ],
   [
    "Diagnostic",
    "Router#",
    "ping 192.168.1.10",
    "Teste la joignabilité depuis l'équipement.",
    "Même logique que sous Linux."
   ],
   [
    "Découverte",
    "Router#",
    "show cdp neighbors",
    "Équipements Cisco voisins et ports de connexion.",
    "Reconstituer le schéma physique du réseau."
   ]
  ]
 },
 "cisco-utiles": {
  "cisco": true,
  "rows": [
   [
    "Vérification",
    "Router#",
    "show version",
    "Modèle, version d'IOS, mémoire, durée de fonctionnement."
   ],
   [
    "Vérification",
    "Router#",
    "show interfaces g0/1",
    "Détail d'une interface : état, erreurs, compteurs."
   ],
   [
    "Vérification",
    "Router#",
    "show running-config interface g0/1",
    "Configuration d'une seule interface."
   ],
   [
    "Vérification",
    "(config)#",
    "do show ip interface brief",
    "Lance une commande show sans quitter le mode configuration."
   ],
   [
    "Vérification",
    "Router#",
    "show arp",
    "Table ARP de l'équipement."
   ],
   [
    "Vérification",
    "Router#",
    "show ipv6 neighbors",
    "Cache de voisins IPv6."
   ],
   [
    "Vérification",
    "Router#",
    "show ipv6 route",
    "Table de routage IPv6."
   ],
   [
    "Vérification",
    "Router#",
    "show logging",
    "Journal de l'équipement."
   ],
   [
    "Confort",
    "(config)#",
    "no ip domain-lookup",
    "Évite qu'une faute de frappe soit prise pour un nom à résoudre."
   ],
   [
    "Confort",
    "(config-line)#",
    "logging synchronous",
    "Les messages ne coupent plus la ligne en cours de saisie."
   ],
   [
    "Confort",
    "(config-line)#",
    "exec-timeout 30 0",
    "Déconnexion après 30 minutes d'inactivité."
   ],
   [
    "Base",
    "(config)#",
    "banner motd #Accès réservé#",
    "Message affiché à la connexion."
   ],
   [
    "Base",
    "(config-if)#",
    "description Lien vers SW1",
    "Description d'une interface."
   ],
   [
    "Base",
    "(config)#",
    "interface range fa0/1 - 24",
    "Configure plusieurs ports en une fois."
   ],
   [
    "Sécurité",
    "(config)#",
    "service password-encryption",
    "Masque les mots de passe en clair dans la configuration."
   ],
   [
    "Sécurité",
    "(config)#",
    "username admin secret <motdepasse>",
    "Compte local pour SSH."
   ],
   [
    "Sécurité",
    "#",
    "show running-config | include username",
    "Liste les comptes locaux configurés."
   ],
   [
    "Sécurité",
    "#",
    "show users",
    "Sessions ouvertes sur l'équipement (console, VTY/SSH)."
   ],
   [
    "SSH",
    "(config)#",
    "ip domain-name exemple.local",
    "Nom de domaine, nécessaire pour générer les clés SSH."
   ],
   [
    "SSH",
    "(config)#",
    "crypto key generate rsa modulus 2048",
    "Génère les clés SSH."
   ],
   [
    "SSH",
    "(config)#",
    "ip ssh version 2",
    "Force SSH version 2."
   ],
   [
    "Switch",
    "(config)#",
    "interface vlan 1  puis  ip address 192.168.1.2 255.255.255.0",
    "Adresse de gestion d'un switch."
   ],
   [
    "Switch",
    "(config)#",
    "ip default-gateway 192.168.1.1",
    "Passerelle d'un switch (pour l'administrer à distance)."
   ],
   [
    "VLAN",
    "(config-if)#",
    "switchport trunk allowed vlan 10,20",
    "Limite les VLAN autorisés sur un trunk."
   ],
   [
    "VLAN",
    "(config-if)#",
    "switchport trunk native vlan 99",
    "VLAN natif (non étiqueté) du trunk."
   ],
   [
    "VLAN",
    "Switch#",
    "show interfaces trunk",
    "Ports en trunk et VLAN autorisés."
   ],
   [
    "VLAN",
    "(config)#",
    "interface g0/0.10  puis  encapsulation dot1Q 10",
    "Sous-interface pour le routage inter-VLAN (router-on-a-stick)."
   ],
   [
    "Spanning tree",
    "Switch#",
    "show spanning-tree",
    "État STP : pont racine, ports bloqués."
   ],
   [
    "Spanning tree",
    "(config-if)#",
    "spanning-tree portfast",
    "Port poste : passe en transmission sans attendre STP."
   ],
   [
    "Agrégation",
    "(config-if)#",
    "channel-group 1 mode active",
    "Agrège des liens en LACP (EtherChannel)."
   ],
   [
    "Agrégation",
    "Switch#",
    "show etherchannel summary",
    "État des agrégats de liens."
   ],
   [
    "Port security",
    "(config-if)#",
    "switchport port-security  puis  switchport port-security maximum 2",
    "Limite le nombre d'adresses MAC sur un port."
   ],
   [
    "Port security",
    "(config-if)#",
    "switchport port-security violation shutdown",
    "Coupe le port en cas de violation."
   ],
   [
    "DHCP",
    "(config)#",
    "ip dhcp excluded-address 192.168.1.1 192.168.1.10",
    "Adresses que le serveur DHCP ne distribue pas."
   ],
   [
    "DHCP",
    "(config)#",
    "ip dhcp pool LAN",
    "Crée une étendue DHCP."
   ],
   [
    "DHCP",
    "(dhcp-config)#",
    "network 192.168.1.0 255.255.255.0  puis  default-router 192.168.1.1  et  dns-server 8.8.8.8",
    "Paramètres de l'étendue."
   ],
   [
    "DHCP",
    "(config-if)#",
    "ip helper-address 10.0.0.5",
    "Relais DHCP vers un serveur d'un autre réseau."
   ],
   [
    "DHCP",
    "Router#",
    "show ip dhcp binding",
    "Baux DHCP attribués."
   ],
   [
    "IPv6",
    "(config-if)#",
    "ipv6 address autoconfig",
    "L'interface prend une adresse par SLAAC."
   ],
   [
    "IPv6",
    "(config)#",
    "ipv6 route ::/0 2001:db8:1::fe",
    "Route par défaut IPv6."
   ],
   [
    "OSPF",
    "(config)#",
    "router ospf 1  puis  network 10.0.0.0 0.0.0.255 area 0",
    "Active OSPF sur les réseaux indiqués (masque inversé)."
   ],
   [
    "OSPF",
    "Router#",
    "show ip ospf neighbor",
    "Voisins OSPF et état de l'adjacence."
   ],
   [
    "ACL",
    "(config)#",
    "access-list 10 permit 192.168.1.0 0.0.0.255",
    "ACL standard (filtre sur la source)."
   ],
   [
    "ACL",
    "(config-if)#",
    "ip access-group 10 in",
    "Applique une ACL à une interface, en entrée."
   ],
   [
    "ACL",
    "Router#",
    "show access-lists",
    "ACL et nombre de correspondances."
   ],
   [
    "NAT",
    "(config-if)#",
    "ip nat inside  /  ip nat outside",
    "Désigne les interfaces internes et externes."
   ],
   [
    "NAT",
    "(config)#",
    "ip nat inside source list 1 interface g0/0 overload",
    "NAT avec surcharge de port (PAT)."
   ],
   [
    "NAT",
    "Router#",
    "show ip nat translations",
    "Traductions NAT en cours."
   ],
   [
    "Découverte",
    "(config)#",
    "lldp run",
    "Active LLDP (équivalent standard de CDP)."
   ],
   [
    "Diagnostic",
    "Router#",
    "traceroute 8.8.8.8",
    "Chemin jusqu'à une destination."
   ],
   [
    "Diagnostic",
    "Router#",
    "debug ip icmp  puis  undebug all",
    "Affiche les messages ICMP reçus ; undebug all arrête tout."
   ],
   [
    "Maintenance",
    "Router#",
    "erase startup-config  puis  reload",
    "Remise à zéro de la configuration."
   ]
  ]
 },
 "powershell-essentiels": {
  "cisco": false,
  "label": "PowerShell",
  "rows": [
   [
    "Adresses",
    "Get-NetIPConfiguration",
    "Adresses, passerelle et DNS de chaque carte réseau (l'équivalent de ipconfig).",
    "La première commande à taper pour savoir où on en est."
   ],
   [
    "Adresses",
    "Get-NetIPAddress -AddressFamily IPv4",
    "Toutes les adresses IPv4 de la machine, avec leur longueur de préfixe (IPv6 pour l'IPv6).",
    "Voir précisément quelle adresse est sur quelle carte."
   ],
   [
    "Interfaces",
    "Get-NetAdapter",
    "Cartes réseau : nom, état (Up, Disconnected), adresse MAC, vitesse.",
    "Le nom affiché (InterfaceAlias) sert dans toutes les autres commandes."
   ],
   [
    "Interfaces",
    "Enable-NetAdapter -Name \"<carte>\"",
    "Active une carte réseau (Disable-NetAdapter pour la désactiver).",
    "Une carte désactivée n'envoie rien, même bien configurée."
   ],
   [
    "Routage",
    "Get-NetRoute -AddressFamily IPv4",
    "Table de routage ; la route 0.0.0.0/0 est la passerelle par défaut.",
    "Sans route par défaut, pas d'accès hors du réseau local."
   ],
   [
    "Voisins",
    "Get-NetNeighbor",
    "Cache ARP (IPv4) et NDP (IPv6) : adresse IP ↔ adresse MAC.",
    "Voir si une machine du réseau local a répondu."
   ],
   [
    "Diagnostic",
    "Test-Connection <hôte>",
    "Ping (ICMP) en PowerShell.",
    "Premier test de joignabilité."
   ],
   [
    "Diagnostic",
    "Test-NetConnection <hôte> -Port <port>",
    "Teste un port TCP : TcpTestSucceeded vaut True s'il est ouvert.",
    "Distinguer « machine injoignable » de « service fermé ou filtré »."
   ],
   [
    "Diagnostic",
    "Test-NetConnection <hôte> -TraceRoute",
    "Liste les routeurs traversés jusqu'à la destination.",
    "Trouver à quel saut la communication s'arrête."
   ],
   [
    "DNS",
    "Resolve-DnsName <nom>",
    "Interroge le DNS (-Type AAAA pour l'IPv6, -Server pour choisir le serveur).",
    "Distinguer une panne réseau d'une panne DNS."
   ],
   [
    "DNS",
    "Get-DnsClientServerAddress",
    "Serveurs DNS utilisés par chaque carte.",
    "Premier réflexe quand les noms ne se résolvent plus."
   ],
   [
    "Configuration",
    "New-NetIPAddress -InterfaceAlias \"<carte>\" -IPAddress 192.168.1.10 -PrefixLength 24 -DefaultGateway 192.168.1.1",
    "Pose une adresse fixe et la passerelle (persistant).",
    "Configuration réseau sans passer par l'interface graphique."
   ],
   [
    "Configuration",
    "Set-DnsClientServerAddress -InterfaceAlias \"<carte>\" -ServerAddresses 1.1.1.1",
    "Définit le ou les serveurs DNS de la carte.",
    "Indispensable après une adresse fixe."
   ],
   [
    "Ports",
    "Get-NetTCPConnection -State Listen",
    "Ports TCP en écoute, avec le numéro du processus (OwningProcess).",
    "Savoir si un service écoute, et sur quelle adresse."
   ],
   [
    "Services",
    "Get-Service <nom>",
    "État d'un service (Running, Stopped). Restart-Service pour le redémarrer.",
    "Vérifier qu'un service tourne avant de chercher plus loin."
   ],
   [
    "Pare-feu",
    "Get-NetFirewallProfile",
    "État du pare-feu Windows pour les profils Domain, Private et Public.",
    "Vérifier que le pare-feu ne bloque pas le flux testé."
   ],
   [
    "Utilisateurs",
    "Get-LocalUser",
    "Liste les comptes locaux de la machine, avec la colonne Enabled.",
    "Un compte désactivé reste listé : regarder Enabled."
   ],
   [
    "Utilisateurs",
    "whoami /all",
    "Compte courant, ses groupes et ses privilèges.",
    "Vérifier que la session est bien administrateur."
   ],
   [
    "Aide",
    "Get-Help <commande> -Examples",
    "Exemples d'utilisation d'une commande.",
    "Retrouver la bonne syntaxe sans chercher sur Internet."
   ],
   [
    "Aide",
    "Get-Command *<mot>*",
    "Liste les commandes dont le nom contient le mot (ex. *dns*).",
    "Trouver une commande dont on ne connaît pas le nom exact."
   ]
  ]
 },
 "powershell-utiles": {
  "cisco": false,
  "label": "PowerShell",
  "rows": [
   [
    "Adresses",
    "Remove-NetIPAddress -IPAddress 192.168.1.10 -Confirm:$false",
    "Retire une adresse."
   ],
   [
    "Adresses",
    "Get-NetIPAddress -AddressFamily IPv6",
    "Adresses IPv6, dont le lien local fe80::."
   ],
   [
    "Configuration",
    "Set-NetIPInterface -InterfaceAlias \"<carte>\" -Dhcp Enabled",
    "Repasse la carte en DHCP."
   ],
   [
    "Configuration",
    "Set-DnsClientServerAddress -InterfaceAlias \"<carte>\" -ResetServerAddresses",
    "Revient aux DNS fournis par le DHCP."
   ],
   [
    "Configuration",
    "Rename-NetAdapter -Name \"Ethernet\" -NewName \"LAN\"",
    "Renomme une carte réseau."
   ],
   [
    "Interfaces",
    "Get-NetAdapterStatistics",
    "Octets et paquets envoyés et reçus par carte."
   ],
   [
    "Routage",
    "New-NetRoute -DestinationPrefix 10.0.0.0/8 -InterfaceAlias \"<carte>\" -NextHop 192.168.1.254",
    "Ajoute une route statique."
   ],
   [
    "Routage",
    "Find-NetRoute -RemoteIPAddress 8.8.8.8",
    "Montre quelle route et quelle adresse source seraient utilisées."
   ],
   [
    "Voisins",
    "Remove-NetNeighbor -InterfaceAlias \"<carte>\" -Confirm:$false",
    "Vide le cache ARP / NDP de la carte."
   ],
   [
    "DNS",
    "Clear-DnsClientCache",
    "Vide le cache DNS de la machine."
   ],
   [
    "DNS",
    "Resolve-DnsName <nom> -Type MX -Server 1.1.1.1",
    "Interroge un serveur DNS précis pour un type d'enregistrement."
   ],
   [
    "Ports",
    "Get-Process -Id (Get-NetTCPConnection -LocalPort 443 -State Listen).OwningProcess",
    "Quel programme écoute sur le port 443."
   ],
   [
    "Pare-feu",
    "New-NetFirewallRule -DisplayName \"SSH\" -Direction Inbound -Protocol TCP -LocalPort 22 -Action Allow",
    "Autorise un port en entrée."
   ],
   [
    "Pare-feu",
    "Get-NetFirewallRule -Enabled True -Direction Inbound",
    "Règles d'entrée actives."
   ],
   [
    "Pare-feu",
    "Remove-NetFirewallRule -DisplayName \"SSH\"",
    "Supprime une règle."
   ],
   [
    "Accès distant",
    "Enable-PSRemoting -Force",
    "Active l'administration à distance (WinRM) sur la machine."
   ],
   [
    "Accès distant",
    "Enter-PSSession -ComputerName <hôte>",
    "Ouvre une session PowerShell sur une machine distante (Exit-PSSession pour sortir)."
   ],
   [
    "Accès distant",
    "Invoke-Command -ComputerName <hôte> -ScriptBlock { <commande> }",
    "Lance une commande sur une ou plusieurs machines distantes."
   ],
   [
    "Transfert",
    "Copy-Item .\\fichier.txt \\\\<hôte>\\c$\\Temp\\",
    "Copie un fichier vers un partage réseau."
   ],
   [
    "Système",
    "Get-ComputerInfo",
    "Nom, version de Windows, matériel, domaine."
   ],
   [
    "Système",
    "Rename-Computer -NewName <nom> -Restart",
    "Renomme la machine et redémarre."
   ],
   [
    "Système",
    "Get-HotFix",
    "Mises à jour Windows installées."
   ],
   [
    "Utilisateurs",
    "net user",
    "Liste les comptes locaux (marche aussi dans cmd). net user <login> /domain pour un compte du domaine."
   ],
   [
    "Utilisateurs",
    "Get-LocalGroupMember Administrateurs",
    "Membres du groupe Administrateurs local (Administrators sur un Windows en anglais)."
   ],
   [
    "Utilisateurs",
    "query user",
    "Sessions ouvertes sur le serveur, en console et en RDP."
   ],
   [
    "Domaine",
    "Add-Computer -DomainName <domaine> -Restart",
    "Joint la machine à un domaine Active Directory."
   ],
   [
    "Domaine",
    "Get-ADUser <login> -Properties *",
    "Détail d'un compte Active Directory (module ActiveDirectory, RSAT)."
   ],
   [
    "Domaine",
    "New-ADUser -Name \"<nom>\" -SamAccountName <login> -AccountPassword (Read-Host -AsSecureString) -Enabled $true",
    "Crée un utilisateur Active Directory."
   ],
   [
    "Domaine",
    "Get-ADUser -Filter * | Select-Object Name, SamAccountName, Enabled",
    "Liste tous les utilisateurs du domaine Active Directory (module ActiveDirectory, RSAT)."
   ],
   [
    "Domaine",
    "Search-ADAccount -AccountDisabled -UsersOnly",
    "Comptes AD désactivés."
   ],
   [
    "Journaux",
    "Get-WinEvent -LogName System -MaxEvents 20",
    "20 derniers événements du journal Système."
   ],
   [
    "Scripts",
    "Set-ExecutionPolicy RemoteSigned -Scope CurrentUser",
    "Autorise l'exécution des scripts locaux pour l'utilisateur courant."
   ],
   [
    "Sortie",
    "<commande> | Format-Table -AutoSize",
    "Affiche le résultat en tableau lisible (Format-List pour tout voir)."
   ],
   [
    "Sortie",
    "<commande> | Where-Object <propriété> -eq <valeur>",
    "Filtre les résultats (ex. Get-NetAdapter | Where-Object Status -eq Up)."
   ]
  ]
 }
};
