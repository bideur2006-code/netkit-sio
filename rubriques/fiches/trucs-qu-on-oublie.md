---
pastille: ?!
resume: La question comme on se la pose, la commande juste en dessous.
tags: linux, windows, astuces
ordre: 10
---
# Les trucs qu'on oublie

## Linux

:::cartes
### Quel programme occupe le port 8080 ?
```
sudo ss -tulpn | grep :8080
```

### Qu'est-ce qui remplit le disque ?
```
sudo du -sh /var/* | sort -h
```

### Extraire une archive .tar.gz
```
tar -xzf archive.tar.gz
```

### Relancer la dernière commande avec sudo
```
sudo !!
```

### Suivre le journal d'un service en direct
```
sudo journalctl -u nginx -f
```

### Tester la configuration nginx
```
sudo nginx -t
```
:::

## Windows

:::cartes
### Vider le cache DNS
```
ipconfig /flushdns
```

### Est-ce que le port répond ?
```
Test-NetConnection serveur -Port 443
```
:::

## Cisco

:::cartes
### Sauvegarder la configuration
```
copy running-config startup-config
```

### L'état des interfaces en une ligne
```
show ip interface brief
```
:::
