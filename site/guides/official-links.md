# Official links: downloads, docs and updates

Every download, manual and update page the guides mention, from the vendor or
project itself. If a guide tells you to get something, the link is here.
Bookmark this page and skip search results.

> **Safe-download habits:** check the address bar matches the domain listed
> here before you click Download. Ignore "sponsored" search results and
> "download mirror" sites. Where a page offers a SHA-256 checksum, it is the
> project's own way to prove the file was not changed.

---

## Your Windows PC

| What | Download | Docs and updates |
|---|---|---|
| Git for Windows (includes Git Bash) | [git-scm.com/downloads/win](https://git-scm.com/downloads/win) | [Git docs](https://git-scm.com/doc) · update: run `git update-git-for-windows` |
| Docker Desktop for Windows | [Install guide and download](https://docs.docker.com/desktop/setup/install/windows-install/) | [Release notes](https://docs.docker.com/desktop/release-notes/) · update: Docker Desktop → Settings → Software updates |
| Raspberry Pi Imager | [raspberrypi.com/software](https://www.raspberrypi.com/software/) | [Getting started](https://www.raspberrypi.com/documentation/computers/getting-started.html) |
| PowerShell 7 (optional; Windows PowerShell 5 works) | [Install PowerShell on Windows](https://learn.microsoft.com/en-us/powershell/scripting/install/installing-powershell-on-windows) | |
| OpenSSH client (`ssh` to the Pi; built into Windows 10/11) | [Install or turn on OpenSSH](https://learn.microsoft.com/en-us/windows-server/administration/openssh/openssh_install_firstuse) | |
| Rufus (writes the Debian USB for vela-01, Arx build) | [rufus.ie](https://rufus.ie/) | |
| WSL, Windows Subsystem for Linux (builds the auto-install USB image) | [learn.microsoft.com/windows/wsl/install](https://learn.microsoft.com/windows/wsl/install) | |
| xorriso (edits the Debian install image for the auto-install USB) | [gnu.org/software/xorriso](https://www.gnu.org/software/xorriso/) | |
| dnsmasq (lab DNS on srv-01) | [thekelleys.org.uk/dnsmasq](https://thekelleys.org.uk/dnsmasq/doc.html) | |
| Debian automated install (preseeding) | [debian.org/releases/trixie/amd64/apb.en.html](https://www.debian.org/releases/trixie/amd64/apb.en.html) | |
| Visual Studio Code (optional editor) | [code.visualstudio.com](https://code.visualstudio.com/) | |
| Brave (Parallax Labs standard browser) | [brave.com/download](https://brave.com/download/) | [Brave Shields](https://brave.com/shields/) · update: Brave menu → Help → About Brave |
| Firefox (alternative browser) | [mozilla.org/firefox/new](https://www.mozilla.org/firefox/new/) | update: Firefox → Settings → General → Firefox updates |
| WinGet, the Windows package manager (App Installer) | Built in; update it from Microsoft Store → Downloads → Get updates | [WinGet docs](https://learn.microsoft.com/windows/package-manager/winget/) · [App Installer](https://learn.microsoft.com/windows/msix/app-installer/install-update-app-installer) |
| Windows Update | Settings → Windows Update | [Install Windows updates](https://support.microsoft.com/windows/update-windows-3c5ae7fc-9fb6-9af1-1984-b5e0412c556a) |
| PC maker update apps (BIOS, firmware, drivers) | [Dell Command Update](https://www.dell.com/support/kbdoc/000177325/dell-command-update) · [HP drivers](https://support.hp.com/drivers) · [Lenovo support](https://pcsupport.lenovo.com) | |
| Wireshark (open pcaps) | [wireshark.org/download](https://www.wireshark.org/download.html) | [User guide](https://www.wireshark.org/docs/) |

## Operating systems

| What | Download | Docs and updates |
|---|---|---|
| Raspberry Pi OS Lite (64-bit), for each Raspberry Pi | Pick it inside Raspberry Pi Imager, or [all images](https://www.raspberrypi.com/software/operating-systems/) | [Raspberry Pi OS docs, incl. updating](https://www.raspberrypi.com/documentation/computers/os.html) |
| Debian 13 netinst, for vela-01 (Arx build) | [Debian netinst](https://www.debian.org/distrib/netinst) · [all downloads](https://www.debian.org/download) | [Installation guide](https://www.debian.org/releases/stable/installmanual) · [security updates](https://www.debian.org/security/) |
| Debian 13 DVD-1 image, for the offline install USB | [DVD images (amd64)](https://cdimage.debian.org/debian-cd/current/amd64/iso-dvd/) · [check an image](https://www.debian.org/CD/verify) | [Debian firmware](https://wiki.debian.org/Firmware) · [firmware packages](https://deb.debian.org/debian/dists/trixie/non-free-firmware/) |
| Kali Linux (RED team machine, later phases) | [kali.org/get-kali](https://www.kali.org/get-kali/) | [Kali docs](https://www.kali.org/docs/) |

## Raspberry Pi hardware (sensor and endpoint parts)

| Part | Product page | Docs |
|---|---|---|
| Raspberry Pi 5 | [Raspberry Pi 5](https://www.raspberrypi.com/products/raspberry-pi-5/) | [Pi 5 docs, incl. bootloader updates](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html) |
| Active Cooler | [Active Cooler](https://www.raspberrypi.com/products/active-cooler/) | |
| 27 W USB-C power supply | [27W power supply](https://www.raspberrypi.com/products/27w-power-supply/) | |
| RTC battery (keeps the Pi 5's clock with the power off) | [RTC battery](https://www.raspberrypi.com/products/rtc-battery/) | [Real-time clock docs](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html#real-time-clock-rtc) |
| M.2 HAT+ (NVMe SSD) | [M.2 HAT+](https://www.raspberrypi.com/products/m2-hat-plus/) | [M.2 HAT+ docs](https://www.raspberrypi.com/documentation/accessories/m2-hat-plus.html) |
| Where to buy | [Approved resellers](https://www.raspberrypi.com/resellers/) | |

## MikroTik class network

| Part | Product page | Manual |
|---|---|---|
| Router, reference: RB5009UG+S+IN | [RB5009UG+S+IN](https://mikrotik.com/product/rb5009ug_s_in) | [User manual](https://help.mikrotik.com/docs/spaces/UM/pages/78086262/RB5009UG+S+IN) |
| Router, budget: hEX S | [hEX S](https://mikrotik.com/product/hex_s) | [User manual](https://help.mikrotik.com/docs/spaces/UM/pages/18350173/hEX+S) |
| Switch, reference: CRS326-24G-2S+IN | [CRS326-24G-2S+IN](https://mikrotik.com/product/crs326_24g_2s_in) | [Manual](https://manual.mikrotik.com/hardware/crs326-24g-2s-plus-in/) |
| Switch, budget: CSS610-8G-2S+IN | [CSS610-8G-2S+IN](https://mikrotik.com/product/css610_8g_2s_in) | [Manual](https://manual.mikrotik.com/hardware/css610-8g-2s-plus-in/) |
| Router + switch (rsw-01): RB5009UPr+S+IN | [RB5009UPr+S+IN](https://mikrotik.com/product/rb5009upr_s_in) | [User manual](https://help.mikrotik.com/docs/spaces/UM/pages/141197359/RB5009UPr+S+IN) |
| Router + switch with Wi-Fi: hAP ax³ | [hAP ax³](https://mikrotik.com/product/hap_ax3) | [User manual](https://help.mikrotik.com/docs/spaces/UM/pages/150601820/hAP+ax%C2%B3) |
| Lab Wi-Fi (optional): cAP ax | [cAP ax](https://mikrotik.com/product/cap_ax) | [User manual](https://help.mikrotik.com/docs/spaces/UM/pages/183369729/cAP+ax) |
| WinBox (Windows app to configure MikroTik) | [Download WinBox](https://mikrotik.com/download/winbox) | [How to install WinBox](https://help.mikrotik.com/docs/spaces/RKB/pages/6488069/How+to+install+WinBox) |
| RouterOS updates and all downloads | [mikrotik.com/download](https://mikrotik.com/download) | [RouterOS docs](https://help.mikrotik.com/docs/) |
| Where to buy | [Distributors](https://mikrotik.com/buy) | |

## What Vela installs for you (reference)

The Vela installer and USB bundle fetch these. You do not need to download
them by hand; the links are for reading the docs and checking for updates.

| Tool | Where it comes from | Docs and updates |
|---|---|---|
| Docker Engine (on the Pi and vela-01) | [Docker on Debian](https://docs.docker.com/engine/install/debian/) · [Debian 13 packages](https://download.docker.com/linux/debian/dists/trixie/pool/stable/amd64/) · [static ARM builds](https://download.docker.com/linux/static/stable/aarch64/) | [Engine release notes](https://docs.docker.com/engine/release-notes/) |
| Suricata (IDS) | [suricata.io/download](https://suricata.io/download/) | [Suricata docs](https://docs.suricata.io/) |
| ET Open rules | [rules.emergingthreats.net/open](https://rules.emergingthreats.net/open/) | [suricata-update docs](https://docs.suricata.io/en/latest/rule-management/suricata-update.html) |
| Vector (log pipeline) | [Install Vector](https://vector.dev/docs/setup/installation/) | [Releases](https://vector.dev/releases/) |
| SQLite (vela-store) | [sqlite.org/download](https://www.sqlite.org/download.html) | [SQLite docs](https://www.sqlite.org/docs.html) |
| tcpreplay (TEST traffic) | [tcpreplay](https://tcpreplay.appneta.com/) | |
| iperf3 (speed tests; server on ep-10, client on endpoints and ops-01) | [Debian package](https://packages.debian.org/trixie/iperf3) | [iperf3 docs](https://software.es.net/iperf/) |
| Brave on ops-01 (Linux) | [Brave's official Debian repository](https://brave.com/linux/) | Updates with the system (sudo vela-setup) |
| WinBox 4 for Linux (ops-01) | [Download WinBox](https://mikrotik.com/download/winbox) | [WinBox manual](https://manual.mikrotik.com/docs/management-tools/winbox/) |

## Later phases (planned tools)

| Tool | Download | Docs |
|---|---|---|
| Zeek | [Get Zeek](https://zeek.org/get-zeek/) | [Zeek docs](https://docs.zeek.org/) |
| Wazuh | [Installation guide](https://documentation.wazuh.com/current/installation-guide/index.html) | [Wazuh docs](https://documentation.wazuh.com/current/index.html) |
| osquery (Animus; installed on every endpoint) | [osquery.io/downloads](https://osquery.io/downloads) · [GitHub releases](https://github.com/osquery/osquery/releases) | [osquery docs](https://osquery.readthedocs.io/) |
| Sysmon (Animus, Windows) | [Sysmon on Microsoft Learn](https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon) | |
| OpenSearch | [opensearch.org/downloads](https://opensearch.org/downloads/) | [OpenSearch docs](https://docs.opensearch.org/) |
| Arkime | [arkime.com/downloads](https://arkime.com/downloads) | [Arkime docs](https://arkime.com/learn) |
| Nmap | [nmap.org/download](https://nmap.org/download) | [Nmap docs](https://nmap.org/docs.html) |
| Metasploit Framework (optional on sen-RT1) | [Nightly installers](https://docs.metasploit.com/docs/using-metasploit/getting-started/nightly-installers.html) | [Metasploit docs](https://docs.metasploit.com/) |
| Hydra (sen-RT1) | [thc-hydra on GitHub](https://github.com/vanhauser-thc/thc-hydra) | |
| John the Ripper (sen-RT1) | [openwall.com/john](https://www.openwall.com/john/) | |
| hashcat (sen-RT1) | [hashcat.net](https://hashcat.net/hashcat/) | [hashcat wiki](https://hashcat.net/wiki/) |
| sqlmap (sen-RT1) | [sqlmap.org](https://sqlmap.org/) | |
| OWASP ZAP (web testing proxy) | [zaproxy.org/download](https://www.zaproxy.org/download/) | [ZAP docs](https://www.zaproxy.org/docs/) |
| Burp Suite Community Edition (web testing proxy) | [PortSwigger download](https://portswigger.net/burp/communitydownload) | |
| nftables (sen-RT1 red-team guard) | [nftables wiki](https://wiki.nftables.org/) | |
| CTFd (CTF board) | [CTFd on GitHub](https://github.com/CTFd/CTFd) | [CTFd docs](https://docs.ctfd.io/) |
| Cowrie (honeypot) | [Cowrie on GitHub](https://github.com/cowrie/cowrie) | [Cowrie docs](https://docs.cowrie.org/) |
| OWASP Juice Shop (vulnerable target) | [Juice Shop project](https://owasp.org/www-project-juice-shop/) | |
| DVWA (vulnerable target) | [DVWA on GitHub](https://github.com/digininja/DVWA) | |
| Metasploitable 2 (vulnerable target) | [Rapid7 docs and download](https://docs.rapid7.com/metasploit/metasploitable-2/) | |
| apt-cacher-ng (local package mirror on vela-01) | [apt-cacher-ng home](https://www.unix-ag.uni-kl.de/~bloch/acng/) | |

Vulnerable targets run **only inside the TEST sandbox**, never on a network
anyone else uses.

## CVE and threat lookups

| What | Link |
|---|---|
| CVE records | [cve.org](https://www.cve.org/) |
| NIST National Vulnerability Database | [nvd.nist.gov](https://nvd.nist.gov/) |
| Vulnerability-Lookup (CIRCL) | [vulnerability.circl.lu](https://vulnerability.circl.lu/) · [source](https://github.com/vulnerability-lookup/vulnerability-lookup) |
| MITRE ATT&CK | [attack.mitre.org](https://attack.mitre.org/) |

## Lab accounts and code

| What | Link |
|---|---|
| Parallax Labs on GitHub | [github.com/parallax-labs-hq](https://github.com/parallax-labs-hq) |
| Vela repo | [parallax-labs-hq/vela](https://github.com/parallax-labs-hq/vela) |
| Website repo | [parallax-labs-hq/parallax-labs.org](https://github.com/parallax-labs-hq/parallax-labs.org) |
| Lab rules | [parallax-labs-hq/.github](https://github.com/parallax-labs-hq/.github) |
| Website preview (sign in) | [parallax-labs-org.space.fast](https://parallax-labs-org.space.fast/) |
| GitHub sign-in help for Git | [Caching GitHub credentials](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git) |

## Deploying on an existing network (planned)

Tools from the [Vela on an existing network](#existing-network) guide. The
network owner's IT team may already run some of these.

| Tool | Download | Docs |
|---|---|---|
| Nmap (network scanner; only with permission) | [nmap.org/download](https://nmap.org/download) | [Nmap docs](https://nmap.org/docs.html) |
| Netdisco (maps switches and neighbors over SNMP) | [netdisco.org](https://netdisco.org/) | [Netdisco on GitHub](https://github.com/netdisco/netdisco) |
| LibreNMS (SNMP monitoring and maps) | [Install LibreNMS](https://docs.librenms.org/Installation/Install-LibreNMS/) | [LibreNMS docs](https://docs.librenms.org/) |
| GoFlow2 (NetFlow, IPFIX and sFlow collector) | [GoFlow2 on GitHub](https://github.com/netsampler/goflow2) | |
| Vector syslog input | [Vector syslog source](https://vector.dev/docs/reference/configuration/sources/syslog/) | |
