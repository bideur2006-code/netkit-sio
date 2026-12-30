---
pastille: ?!
resume: The question as you'd ask it, with the command right below.
tags: linux, windows, tips
ordre: 10
---
# The things we forget

## Linux

:::cartes
### Which program is using port 8080?
```
sudo ss -tulpn | grep :8080
```

### What is filling up the disk?
```
sudo du -sh /var/* | sort -h
```

### Extract a .tar.gz archive
```
tar -xzf archive.tar.gz
```

### Run the last command again with sudo
```
sudo !!
```

### Follow a service's log live
```
sudo journalctl -u nginx -f
```

### Test the nginx configuration
```
sudo nginx -t
```
:::

## Windows

:::cartes
### Flush the DNS cache
```
ipconfig /flushdns
```

### Is the port answering?
```
Test-NetConnection server -Port 443
```
:::

## Cisco

:::cartes
### Save the configuration
```
copy running-config startup-config
```

### Interface status, one line each
```
show ip interface brief
```
:::
