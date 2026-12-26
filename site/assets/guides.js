// Parallax Labs guides reader.
// Pulls each guide's Markdown from GitHub (or from /guides/ on this site) when it
// opens, so the site never holds a stale copy. No build step, no dependencies.
(function () {
  "use strict";

  var RAW = "https://raw.githubusercontent.com/";
  var BLOB = "https://github.com/";

  // First mention of these in a guide links to the official page, so nobody
  // has to search for downloads. Keep in step with guides/official-links.md.
  var OFFICIAL = [
    ["Raspberry Pi Imager", "https://www.raspberrypi.com/software/"],
    ["Raspberry Pi OS", "https://www.raspberrypi.com/software/operating-systems/"],
    ["Raspberry Pi 5", "https://www.raspberrypi.com/products/raspberry-pi-5/"],
    ["RTC Battery", "https://www.raspberrypi.com/products/rtc-battery/"],
    ["Active Cooler", "https://www.raspberrypi.com/products/active-cooler/"],
    ["M.2 HAT+", "https://www.raspberrypi.com/products/m2-hat-plus/"],
    ["Docker Desktop", "https://docs.docker.com/desktop/setup/install/windows-install/"],
    ["Git for Windows", "https://git-scm.com/downloads/win"],
    ["Debian 13", "https://www.debian.org/distrib/netinst"],
    ["Suricata", "https://suricata.io/download/"],
    ["ET Open", "https://rules.emergingthreats.net/open/"],
    ["Zeek", "https://zeek.org/get-zeek/"],
    ["Wazuh", "https://documentation.wazuh.com/current/installation-guide/index.html"],
    ["osquery", "https://osquery.io/downloads"],
    ["Sysmon", "https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon"],
    ["OpenSearch", "https://opensearch.org/downloads/"],
    ["Arkime", "https://arkime.com/downloads"],
    ["Wireshark", "https://www.wireshark.org/download.html"],
    ["tcpreplay", "https://tcpreplay.appneta.com/"],
    ["CTFd", "https://docs.ctfd.io/"],
    ["Cowrie", "https://docs.cowrie.org/"],
    ["Juice Shop", "https://owasp.org/www-project-juice-shop/"],
    ["DVWA", "https://github.com/digininja/DVWA"],
    ["Metasploitable", "https://docs.rapid7.com/metasploit/metasploitable-2/"],
    ["MITRE ATT&CK", "https://attack.mitre.org/"],
    ["WinBox", "https://mikrotik.com/download/winbox"],
    ["apt-cacher-ng", "https://www.unix-ag.uni-kl.de/~bloch/acng/"],
    ["RouterOS", "https://help.mikrotik.com/docs/"],
    ["RB5009UG+S+IN", "https://mikrotik.com/product/rb5009ug_s_in"],
    ["hEX S", "https://mikrotik.com/product/hex_s"],
    ["CRS326-24G-2S+IN", "https://mikrotik.com/product/crs326_24g_2s_in"],
    ["CSS610-8G-2S+IN", "https://mikrotik.com/product/css610_8g_2s_in"],
    ["cAP ax", "https://mikrotik.com/product/cap_ax"],
    ["Rufus", "https://rufus.ie/"],
    ["WSL", "https://learn.microsoft.com/windows/wsl/install"],
    ["xorriso", "https://www.gnu.org/software/xorriso/"],
    ["dnsmasq", "https://thekelleys.org.uk/dnsmasq/doc.html"],
    ["hAP ax³", "https://mikrotik.com/product/hap_ax3"],
    ["RB5009UPr+S+IN", "https://mikrotik.com/product/rb5009upr_s_in"],
    ["Nmap", "https://nmap.org/download"],
    ["Metasploit Framework", "https://docs.metasploit.com/"],
    ["OWASP ZAP", "https://www.zaproxy.org/download/"],
    ["Burp Suite Community Edition", "https://portswigger.net/burp/communitydownload"],
    ["hashcat", "https://hashcat.net/hashcat/"],
    ["sqlmap", "https://sqlmap.org/"],
    ["Netdisco", "https://netdisco.org/"],
    ["LibreNMS", "https://docs.librenms.org/Installation/Install-LibreNMS/"],
    ["GoFlow2", "https://github.com/netsampler/goflow2"],
    ["Vector", "https://vector.dev/docs/setup/installation/"],
    ["Brave", "https://brave.com/download/"],
    ["iperf3", "https://software.es.net/iperf/"],
    ["Firefox", "https://www.mozilla.org/firefox/new/"],
    ["Dell Command | Update", "https://www.dell.com/support/kbdoc/000177325/dell-command-update"],
    ["winget", "https://learn.microsoft.com/windows/package-manager/winget/"]
  ];

  // The guides, in reading order. repo "" means a file served by this site.
  var GROUPS = [
    { label: "Start here", guides: [
      { slug: "git-on-windows", nav: "Git on Windows", repo: "", path: "guides/git-on-windows.md",
        sourceRepo: "parallax-labs-hq/parallax-labs.org", sourcePath: "site/guides/git-on-windows.md",
        blurb: "Get the latest files before you follow any guide." },
      { slug: "official-links", nav: "Official links", repo: "", path: "guides/official-links.md",
        sourceRepo: "parallax-labs-hq/parallax-labs.org", sourcePath: "site/guides/official-links.md",
        blurb: "Every download, manual and update page, straight from the vendor." }
    ] },
    { label: "Vela runbooks", guides: [
      { slug: "roadmap", nav: "Roadmap and dates", repo: "parallax-labs-hq/vela", path: "docs/roadmap.md",
        blurb: "Where every phase and lab stands, with estimated completion windows." },
      { slug: "phase-1-bring-up", nav: "Bring up sen-N1 and vela-01", repo: "parallax-labs-hq/vela", path: "docs/runbooks/phase-1-bring-up.md",
        blurb: "From a blank Pi and a spare PC to Vela in TEST mode, then the benchmarks." },
      { slug: "reference-lab", nav: "Reference lab", repo: "parallax-labs-hq/vela", path: "docs/reference-lab.md",
        blurb: "The parts list another teacher can buy to rebuild the lab." },
      { slug: "classroom-use", nav: "Classroom use", repo: "parallax-labs-hq/vela", path: "docs/classroom-use.md",
        blurb: "Authorization and acceptable use, with the sign-off checklist." },
      { slug: "challenge-control", nav: "Challenge admin panels", repo: "parallax-labs-hq/vela", path: "docs/decisions/0008-challenge-control.md",
        blurb: "The accepted design: one admin panel each for Juice Shop, DVWA, CTFd and our own command-line game. The first two are built." },
      { slug: "range-tools", nav: "Range tools (draft)", repo: "parallax-labs-hq/vela", path: "docs/range-tools.md",
        blurb: "The commands that set up a lab and put it back: a store for every team, zones, faults and range plays." },
      { slug: "names-to-confirm", nav: "Names to confirm", repo: "parallax-labs-hq/vela", path: "docs/names-to-confirm.md",
        blurb: "Names picked on build night that still need your yes." }
    ] },
    { label: "Provision devices", guides: [
      { slug: "admin-console-windows", nav: "Provision adm-01 (Windows 11)", repo: "parallax-labs-hq/vela", path: "docs/setup/provision-adm-01.md",
        blurb: "Turn a Windows 11 Home or Pro laptop into the admin console: local account, updates, lab address, firewall, tools, plus setup and check scripts." },
      { slug: "provision-ep-01", nav: "Provision ep-01 (Pi endpoint)", repo: "parallax-labs-hq/vela", path: "docs/setup/provision-ep-01.md",
        blurb: "Build the Raspberry Pi endpoint once for every range: name, lab address, tools and Animus, with setup and check scripts." },
      { slug: "provision-sen-n1", nav: "Provision sen-N1 (Pi sensor)", repo: "parallax-labs-hq/vela", path: "docs/setup/provision-sen-n1.md",
        blurb: "Build the Raspberry Pi network sensor once: lab address, capture adapter, Vela in TEST mode, with setup and check scripts." },
      { slug: "provision-rsw-01", nav: "Provision rsw-01 (MikroTik)", repo: "parallax-labs-hq/vela", path: "docs/setup/provision-rsw-01.md",
        blurb: "Set up the RB5009 router-and-switch once for every range with a RouterOS setup script and check script." },
      { slug: "provision-sw-01", nav: "Provision sw-01 (MikroTik switch)", repo: "parallax-labs-hq/vela", path: "docs/setup/provision-sw-01.md",
        blurb: "Turn a hEX S into the range's plain second switch at 10.44.0.2 on rsw-01 ether8, with RouterOS setup and check scripts." },
      { slug: "provision-rtr-02", nav: "Provision rtr-02 (branch router)", repo: "parallax-labs-hq/vela", path: "docs/setup/provision-rtr-02.md",
        blurb: "Set up a hEX S as the branch router: branch network 10.44.10.1, two link addresses and no routes, with RouterOS setup and check scripts." },
      { slug: "provision-vela-01", nav: "Provision vela-01 (server)", repo: "parallax-labs-hq/vela", path: "docs/setup/provision-vela-01.md",
        blurb: "Build the Vela server (Arx build) once on Debian 13: lab address, data drive, Vela server role, with setup and check scripts." },
      { slug: "backup-restore-vela-01", nav: "Back up and restore a device (draft)", repo: "parallax-labs-hq/vela", path: "docs/setup/backup-restore-vela-01.md",
        blurb: "Draft: one command saves a device to a USB drive, encrypted, and one puts it back after a rebuild or onto the standby server." },
      { slug: "lab-ready-check", nav: "Is the lab ready for class? (draft)", repo: "parallax-labs-hq/vela", path: "docs/setup/lab-ready-check.md",
        blurb: "Draft: one command on vela-01 checks the whole lab before class, and tells you how to fix each problem." },
      { slug: "network-map-cables", nav: "Real cables on the Network Map (draft)", repo: "parallax-labs-hq/vela", path: "docs/setup/network-map-cables.md",
        blurb: "Draft: let Vela read the switches' port tables, so the Network Map shows which device is on which port." },
      { slug: "gear-tests", nav: "Real-gear test sheet (draft)", repo: "parallax-labs-hq/vela", path: "docs/setup/gear-tests.md",
        blurb: "Draft: one session on the px cart to test backup and restore, the sen-H1 honeypot and the sw-02 flood tank, with a report line for each." },
      { slug: "provision-ops-01", nav: "Provision ops-01 (team seat)", repo: "parallax-labs-hq/vela", path: "docs/setup/provision-ops-01.md",
        blurb: "Build the team's ops workstation once on Debian 13 with Xfce: WinBox, Brave, Wireshark and the network tools, with setup and check scripts." },
      { slug: "provision-sen-rt1", nav: "Provision sen-RT1 (red team)", repo: "parallax-labs-hq/vela", path: "docs/setup/provision-sen-rt1.md",
        blurb: "Build the red-team workstation once on Debian 13 with Xfce: attack tools, optional Metasploit, and a guard that lets it reach the lab network only." },
      { slug: "provision-sen-h1", nav: "Provision sen-H1 (honeypot, draft)", repo: "parallax-labs-hq/vela", path: "docs/setup/provision-sen-h1.md",
        blurb: "Draft: build the honeypot sensor once: a fake file server on the lab address that reports every touch and sign-in try to Vela." },
      { slug: "provision-ep-10", nav: "Provision ep-10 (practice target)", repo: "parallax-labs-hq/vela", path: "docs/setup/provision-ep-10.md",
        blurb: "Build the practice target once on Debian 13: Juice Shop as the G&G Shop or WorstBuy, and DVWA, reachable on the lab port only, plus a normal Vela endpoint." },
      { slug: "provision-srv-01", nav: "Provision srv-01 (lab DNS, draft)", repo: "parallax-labs-hq/vela", path: "docs/setup/provision-srv-01.md",
        blurb: "Draft: build the lab services server once on Debian 13: lab DNS for every role name and the practice store, on the lab port only." },
      { slug: "provision-ap-01", nav: "Provision ap-01 (MikroTik Wi-Fi)", repo: "parallax-labs-hq/vela", path: "docs/setup/provision-ap-01.md",
        blurb: "Set up the cAP ax once as a plain lab access point: SSID vela-lab, client isolation, no DHCP, with RouterOS setup and check scripts." },
      { slug: "pi-kit", nav: "Pi kits and PCs", repo: "parallax-labs-hq/vela", path: "docs/pi-kit.md",
        blurb: "What a Pi 2GB, 4GB or 8GB kit and a PC include. Guides count only Ethernet cables." },
      { slug: "auto-install-usb", nav: "Auto-install USB (draft)", repo: "parallax-labs-hq/vela", path: "docs/setup/auto-install-usb.md",
        blurb: "Draft: on your Windows PC, make the one USB drive that installs Debian 13 and provisions any PC lab role by itself. Each build guide shows how to install with it." },
      { slug: "offline-debian-usb", nav: "Offline Debian install USB", repo: "parallax-labs-hq/vela", path: "docs/offline-debian-usb.md",
        blurb: "One USB drive that installs Debian 13 with no network, plus every Wi-Fi firmware package and Docker." },
      { slug: "closed-lab-updates", nav: "Getting software into a closed lab", repo: "parallax-labs-hq/vela", path: "docs/closed-lab-updates.md",
        blurb: "Update paths for a closed lab: temporary Wi-Fi, USB offline bundle, firmware through adm-01, local mirror." }
    ] },
    { label: "Build a range", guides: [
      { slug: "range-builds", nav: "Range builds", repo: "parallax-labs-hq/vela", path: "docs/range-builds.md",
        blurb: "How a range is built and grown: provisioning, builds, expansions and the lab address plan." },
      { slug: "capitolium-range", nav: "Build a Capitolium range", repo: "parallax-labs-hq/vela", path: "docs/setup/capitolium-range.md",
        blurb: "Fastest start: one Raspberry Pi runs the whole Vela stack (a Capitolium build) in TEST mode, viewed from the admin console." },
      { slug: "reference-range", nav: "Build the reference range", repo: "parallax-labs-hq/vela", path: "docs/setup/reference-range.md",
        blurb: "One job per box: endpoint, sensor, router-and-switch, vela-01 server and admin console on a closed lab network." },
      { slug: "animus-endpoint", nav: "Set up Animus on an endpoint", repo: "parallax-labs-hq/vela", path: "docs/setup/animus-endpoint.md",
        blurb: "Watch one machine from the inside in ANIMUS mode with osquery, investigated from the admin console. No network capture." }
    ] },
    { label: "Student labs", guides: [
      { slug: "student-labs", nav: "Student labs", repo: "parallax-labs-hq/vela", path: "docs/student-labs.md",
        blurb: "Labs are for students, on a range that is already running. The progression and the rules every lab follows." },
      { slug: "lab-01-hello-vela", nav: "Lab 1: Hello, Vela! (outline)", repo: "parallax-labs-hq/vela", path: "docs/labs/lab-01-hello-vela.md",
        blurb: "Students open a working range and read a practice attack like an analyst. Draft outline." }
    ] },
    { label: "Lab world", guides: [
      { slug: "kestrel-bay", nav: "Kestrel Bay: the world of the labs", repo: "parallax-labs-hq/vela", path: "docs/labs/kestrel-bay.md",
        blurb: "The made-up city, companies, schools, regulars and attackers every lab shares." }
    ] },
    { label: "AP Networking campaigns", guides: [
      { slug: "apnet-labs", nav: "AP Networking campaigns: the year", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/README.md",
        blurb: "Thirteen campaigns that cover the whole course for a self-run team: the day budget, crews, range control and how to build the bench." },
      { slug: "apnet-p01-team-launch", nav: "Campaign 1: Team launch (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/project-01-team-launch.md",
        blurb: "Form the team, write the charter and data rule, tour the bench, sign in." },
      { slug: "apnet-p02-help-desk", nav: "Campaign 2: Help desk (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/project-02-help-desk.md",
        blurb: "Fix slow devices and connections with and without AI, then run a help desk shift and write a tested walkthrough." },
      { slug: "apnet-p03-lock-it-down", nav: "Campaign 3: Lock it down (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/project-03-lock-it-down.md",
        blurb: "Try the classic weak spots on the practice store, then lock down an endpoint and an access point and prove it." },
      { slug: "apnet-p04-small-office-rescue", nav: "Campaign 4: Small office rescue (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/project-04-small-office-rescue.md",
        blurb: "Restore a small office network, document it from the router tables, then recover a lab with several faults and report." },
      { slug: "apnet-p05-office-upgrade", nav: "Campaign 5: Office upgrade (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/project-05-office-upgrade.md",
        blurb: "Measure and upgrade the Wi-Fi, plan addresses, critique an AI design and build a media server." },
      { slug: "apnet-p06-guard-the-office", nav: "Campaign 6: Guard the office (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/project-06-guard-the-office.md",
        blurb: "Audit a home router like an attacker, then build a guest network and test each other's guard." },
      { slug: "apnet-p07-build-the-makerspace", nav: "Campaign 7: Build the makerspace (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/project-07-build-the-makerspace.md",
        blurb: "Plan a makerspace network with the client, learn switching on spare gear, then cable and build a LAN." },
      { slug: "apnet-p08-segment-the-office", nav: "Campaign 8: Segment the office (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/project-08-segment-the-office.md",
        blurb: "Split the office into VLAN zones, then fix and prove the firewall rules between them." },
      { slug: "apnet-p09-game-day-network", nav: "Campaign 9: Game Day network (capstone draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/project-09-game-day-network.md",
        blurb: "Crews break and fix the zoned network, then build and run an event network that uses every box." },
      { slug: "apnet-p10-read-the-wire", nav: "Campaign 10: Read the wire (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/project-10-read-the-wire.md",
        blurb: "Read protocols layer by layer, choose troubleshooting approaches, and work securely at the command line." },
      { slug: "apnet-p11-branch-office", nav: "Campaign 11: Branch office (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/project-11-branch-office.md",
        blurb: "Route between two sites, measure failover, add NAT, OSPF and IPv6, and rehearse recovery." },
      { slug: "apnet-p12-store-downtime-soc", nav: "Campaign 12: Store downtime SOC (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/project-12-store-downtime-soc.md",
        blurb: "Classify failures, read IDS logs on a day of attacks and glitches, then investigate a live store attack, red and blue." },
      { slug: "apnet-p13-network-jobs-and-ai", nav: "Campaign 13: Network jobs and AI (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/project-13-network-jobs-and-ai.md",
        blurb: "Research one network job and how AI is changing it." }
    ] },
    { label: "AP Networking review labs (archived)", folded: true, guides: [
      { slug: "apnet-review-labs", nav: "Review labs: the list", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/README.md",
        blurb: "The 29 single-topic labs the campaigns were built from, kept for review: one lab per learning target." },
      { slug: "apnet-1-0-team-launch", nav: "Lab 1.0: Team launch", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-1-0-team-launch.md",
        blurb: "Review lab, now part of Campaign 1." },
      { slug: "apnet-1-1-sluggish-endpoint", nav: "Lab 1.1: The sluggish endpoint", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-1-1-sluggish-endpoint.md",
        blurb: "Review lab, now part of Campaign 2." },
      { slug: "apnet-1-2-get-the-most-from-the-connection", nav: "Lab 1.2: Get the most from the connection", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-1-2-get-the-most-from-the-connection.md",
        blurb: "Review lab, now part of Campaign 2." },
      { slug: "apnet-1-3-what-could-go-wrong", nav: "Lab 1.3: What could go wrong", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-1-3-what-could-go-wrong.md",
        blurb: "Review lab, now part of Campaign 3." },
      { slug: "apnet-1-4-lock-down-the-endpoint", nav: "Lab 1.4: Lock down the endpoint", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-1-4-lock-down-the-endpoint.md",
        blurb: "Review lab, now part of Campaign 3." },
      { slug: "apnet-p1-help-desk-shift", nav: "Project 1: Help desk shift", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/project-1-help-desk-shift.md",
        blurb: "Review lab, now part of Campaign 2." },
      { slug: "apnet-2-1-missed-connection", nav: "Lab 2.1: Missed connection", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-2-1-missed-connection.md",
        blurb: "Review lab, now part of Campaign 4." },
      { slug: "apnet-2-2-map-the-shared-network", nav: "Lab 2.2: Map the shared network", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-2-2-map-the-shared-network.md",
        blurb: "Review lab, now part of Campaign 4." },
      { slug: "apnet-2-3a-upgrade-the-wifi", nav: "Lab 2.3a: Upgrade the Wi-Fi", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-2-3a-upgrade-the-wifi.md",
        blurb: "Review lab, now part of Campaign 5." },
      { slug: "apnet-2-3b-addresses-for-everyone", nav: "Lab 2.3b: Addresses for everyone", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-2-3b-addresses-for-everyone.md",
        blurb: "Review lab, now part of Campaign 5." },
      { slug: "apnet-2-4-media-server", nav: "Lab 2.4: The media server", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-2-4-media-server.md",
        blurb: "Review lab, now part of Campaign 5." },
      { slug: "apnet-2-5-find-the-weak-spots", nav: "Lab 2.5: Find the weak spots", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-2-5-find-the-weak-spots.md",
        blurb: "Review lab, now part of Campaign 6." },
      { slug: "apnet-2-6-guard-the-network", nav: "Lab 2.6: Guard the network", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-2-6-guard-the-network.md",
        blurb: "Review lab, now part of Campaign 6." },
      { slug: "apnet-p2-computer-lab-disconnected", nav: "Project 2: Computer lab disconnected", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/project-2-computer-lab-disconnected.md",
        blurb: "Review lab, now part of Campaign 4." },
      { slug: "apnet-3-1-plan-the-network", nav: "Lab 3.1: Plan the network", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-3-1-plan-the-network.md",
        blurb: "Review lab, now part of Campaign 7." },
      { slug: "apnet-3-2-switches-loops-topologies", nav: "Lab 3.2: Switches, loops and topologies", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-3-2-switches-loops-topologies.md",
        blurb: "Review lab, now part of Campaign 7." },
      { slug: "apnet-3-3-cable-and-build-a-lan", nav: "Lab 3.3: Cable and build a LAN", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-3-3-cable-and-build-a-lan.md",
        blurb: "Review lab, now part of Campaign 7." },
      { slug: "apnet-3-4-segment-and-subnet", nav: "Lab 3.4: Segment and subnet", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-3-4-segment-and-subnet.md",
        blurb: "Review lab, now part of Campaign 8." },
      { slug: "apnet-3-5-filter-between-zones", nav: "Lab 3.5: Filter between zones", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-3-5-filter-between-zones.md",
        blurb: "Review lab, now part of Campaign 8." },
      { slug: "apnet-3-6-swap-and-fix", nav: "Lab 3.6: Swap and fix", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-3-6-swap-and-fix.md",
        blurb: "Review lab, now part of Campaign 9." },
      { slug: "apnet-p3-game-day-network", nav: "Project 3: Game Day network", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/project-3-game-day-network.md",
        blurb: "Review lab, now part of Campaign 9." },
      { slug: "apnet-4-1-when-networks-fail", nav: "Lab 4.1: When networks fail", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-4-1-when-networks-fail.md",
        blurb: "Review lab, now part of Campaign 12." },
      { slug: "apnet-4-2-read-the-wire", nav: "Lab 4.2: Read the wire", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-4-2-read-the-wire.md",
        blurb: "Review lab, now part of Campaign 10." },
      { slug: "apnet-4-3-command-line-operator", nav: "Lab 4.3: Command line operator", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-4-3-command-line-operator.md",
        blurb: "Review lab, now part of Campaign 10." },
      { slug: "apnet-4-4-paths-and-failures", nav: "Lab 4.4: Paths and failures", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-4-4-paths-and-failures.md",
        blurb: "Review lab, now part of Campaign 11." },
      { slug: "apnet-4-5-watch-the-network", nav: "Lab 4.5: Watch the network", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-4-5-watch-the-network.md",
        blurb: "Review lab, now part of Campaign 12." },
      { slug: "apnet-4-6-built-to-last", nav: "Lab 4.6: Built to last", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-4-6-built-to-last.md",
        blurb: "Review lab, now part of Campaign 11." },
      { slug: "apnet-4-7-network-jobs-and-ai", nav: "Lab 4.7: Network jobs and AI", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/lab-4-7-network-jobs-and-ai.md",
        blurb: "Review lab, now part of Campaign 13." },
      { slug: "apnet-p4-store-downtime-live", nav: "Project 4: Store downtime, live", repo: "parallax-labs-hq/vela", path: "docs/labs/apnet/archive/project-4-store-downtime-live.md",
        blurb: "Review lab, now part of Campaign 12." }
    ] },
    { label: "AP Cybersecurity campaigns", guides: [
      { slug: "apcyb-labs", nav: "AP Cybersecurity campaigns (all)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/README.md",
        blurb: "Sixteen campaigns that cover the whole course: the list, team roles, the range and the tools still to build." },
      { slug: "apcyb-juice-shop-warm-up", nav: "Store warm-up: a first week with Juice Shop (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/juice-shop-warm-up.md",
        blurb: "Draft: five class periods with the practice store for a team new to it: jobs, daily plan, evidence sheets, debrief and instructor tips." },
      { slug: "apcyb-p01-open-the-soc", nav: "Campaign 1: Open the SOC (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/project-01-open-the-soc.md",
        blurb: "Launch the team's security operations center: rules and roles, who attacks and why, and triage at machine speed with an AI helper." },
      { slug: "apcyb-p02-snapgrams-bad-week", nav: "Campaign 2: Snapgram's bad week (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/project-02-snapgrams-bad-week.md",
        blurb: "One week of attacks on Snapgram staff: a phishing lure, password guessing and an evil-twin Wi-Fi network, each found in Vela and stopped." },
      { slug: "apcyb-p03-kill-chain-and-risk", nav: "Campaign 3: Kill chain and risk (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/project-03-kill-chain-and-risk.md",
        blurb: "Replay a full attack step by step, then turn what it reached into a risk register with layered controls." },
      { slug: "apcyb-p04-secure-the-building", nav: "Campaign 4: Secure the building (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/project-04-secure-the-building.md",
        blurb: "Test the lab room's physical security with a consented drill and a planted drop box, build detective controls, then investigate a week of badge logs." },
      { slug: "apcyb-p05-attacks-on-the-wire", nav: "Campaign 5: Attacks on the wire (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/project-05-attacks-on-the-wire.md",
        blurb: "Scan the network, poison its address tables, answer with a rogue DHCP and DNS server and flood a switch, catching and stopping each one." },
      { slug: "apcyb-p06-harden-the-network", nav: "Campaign 6: Harden the network (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/project-06-harden-the-network.md",
        blurb: "Write the network policies, then secure the Wi-Fi and build a VPN for remote work, auditing every device against the policy." },
      { slug: "apcyb-p07-segment-and-detect", nav: "Campaign 7: Segment and detect (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/project-07-segment-and-detect.md",
        blurb: "Split the network into VLANs, write ordered firewall rules for a clinic, then write signature and anomaly detections for what gets through." },
      { slug: "apcyb-p08-know-your-devices", nav: "Campaign 8: Know your devices (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/project-08-know-your-devices.md",
        blurb: "Inventory every device and rate its risk, classify malware by behavior with harmless stand-ins, then assess and harden an IoT controller." },
      { slug: "apcyb-p09-patch-and-harden", nav: "Campaign 9: Patch and harden (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/project-09-patch-and-harden.md",
        blurb: "Find and patch outdated software through the lab's own package shelf, then audit and harden a Linux host, proving each step with the red cell's scans." },
      { slug: "apcyb-p10-prove-who-you-are", nav: "Campaign 10: Prove who you are (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/project-10-prove-who-you-are.md",
        blurb: "Set password and lockout policy from a written policy, let the red cell crack and guess, then add a second factor and watch a stolen password fail." },
      { slug: "apcyb-p11-watch-the-endpoints", nav: "Campaign 11: Watch the endpoints (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/project-11-watch-the-endpoints.md",
        blurb: "Choose and measure detection for three different devices, then investigate a compromised machine from the inside." },
      { slug: "apcyb-p12-data-at-rest", nav: "Campaign 12: Data at rest (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/project-12-data-at-rest.md",
        blurb: "Read a lost drive, encrypt files and a whole drive, race tiny keys to see why real keys are long, then set least-privilege file permissions with a honeypot file." },
      { slug: "apcyb-p13-trust-on-the-wire", nav: "Campaign 13: Trust on the wire (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/project-13-trust-on-the-wire.md",
        blurb: "Exchange keys and encrypted files and catch a tampered file by its hash, then run a lab certificate authority and spot an on-path attacker's fake certificate." },
      { slug: "apcyb-p14-secure-the-store", nav: "Campaign 14: Secure the store (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/project-14-secure-the-store.md",
        blurb: "Audit WorstBuy's web store for broken access control, attack and fix injection flaws, then fix a small app the right way and hand it to the red cell." },
      { slug: "apcyb-p15-catch-and-respond", nav: "Campaign 15: Catch and respond (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/project-15-catch-and-respond.md",
        blurb: "Set honeypots and hash checks and time them against the red cell, hunt a week of web logs, then run the response to a store breach end to end." },
      { slug: "apcyb-p16-red-vs-blue", nav: "Campaign 16: Red vs Blue: Defend Snapgram (draft)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/project-16-red-vs-blue.md",
        blurb: "Capstone: harden and defend a whole range against a time-boxed red team and score detection coverage." }
    ] },
    { label: "AP Cybersecurity review labs (archived)", folded: true, guides: [
      { slug: "apcyb-01-rules-of-engagement", nav: "Lab 1: Rules of engagement (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-01-rules-of-engagement.md",
        blurb: "Archived review lab, now part of Campaign 1. Course launch as a campaign: form the team, assign roles, learn the law and ethics of security work, sign the lab agreement and tour a running range." },
      { slug: "apcyb-02-phish-in-the-queue", nav: "Lab 2: Phish in the queue (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-02-phish-in-the-queue.md",
        blurb: "Archived review lab, now part of Campaign 2. Triage reported messages, then find in Vela which endpoint followed the lure." },
      { slug: "apcyb-03-whos-guessing", nav: "Lab 3: Who's guessing? (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-03-whos-guessing.md",
        blurb: "Archived review lab, now part of Campaign 2. Watch a password-guessing attack, read the login evidence, then beat it with passphrases." },
      { slug: "apcyb-04-twin-networks", nav: "Lab 4: Twin networks (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-04-twin-networks.md",
        blurb: "Archived review lab, now part of Campaign 2. Spot an evil twin in a Wi-Fi survey and see what an eavesdropper reads with and without encryption." },
      { slug: "apcyb-05-threat-brief", nav: "Lab 5: Threat brief (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-05-threat-brief.md",
        blurb: "Archived review lab, now part of Campaign 1. Profile the adversaries behind three made-up campaigns by skill and motive, from evidence." },
      { slug: "apcyb-06-machine-speed", nav: "Lab 6: Machine speed (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-06-machine-speed.md",
        blurb: "Archived review lab, now part of Campaign 1. Triage an automated attack by hand, then with an AI triage helper, verifying every call." },
      { slug: "apcyb-07-anatomy-of-an-attack", nav: "Lab 7: Anatomy of an attack (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-07-anatomy-of-an-attack.md",
        blurb: "Archived review lab, now part of Campaign 3. Replay a full attack in Vela and map every step to the phases of a cyberattack and the tactics behind it." },
      { slug: "apcyb-08-risk-register", nav: "Lab 8: Risk register (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-08-risk-register.md",
        blurb: "Archived review lab, now part of Campaign 3. Inventory the range's assets, rate risks, choose strategies and layer controls in defense in depth." },
      { slug: "apcyb-09-tailgate-drill", nav: "Lab 9: Tailgate drill (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-09-tailgate-drill.md",
        blurb: "Archived review lab, now part of Campaign 4. Run a consented physical-security drill in the lab room and score which controls caught each attempt." },
      { slug: "apcyb-10-the-drop-box", nav: "Lab 10: The drop box (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-10-the-drop-box.md",
        blurb: "Archived review lab, now part of Campaign 4. Walk the lab space for physical weaknesses, then catch a rogue device someone plugged in." },
      { slug: "apcyb-11-guard-the-room", nav: "Lab 11: Guard the room (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-11-guard-the-room.md",
        blurb: "Archived review lab, now part of Campaign 4. Build and place detective controls for the lab room and train your peers to spot physical attacks." },
      { slug: "apcyb-12-badge-trail", nav: "Lab 12: Badge trail (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-12-badge-trail.md",
        blurb: "Archived review lab, now part of Campaign 4. Investigate a week of made-up badge, door and camera logs to find tailgating, a cloned card and an after-hours visit." },
      { slug: "apcyb-13-scan-before-they-do", nav: "Lab 13: Scan before they do (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-13-scan-before-they-do.md",
        blurb: "Archived review lab, now part of Campaign 5. Run an authorized vulnerability scan, rate each finding and watch the scan from the defender's side." },
      { slug: "apcyb-14-on-the-path", nav: "Lab 14: On the path (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-14-on-the-path.md",
        blurb: "Archived review lab, now part of Campaign 5. Catch ARP poisoning in the address tables and the capture, then lock it down." },
      { slug: "apcyb-15-wrong-answers", nav: "Lab 15: Wrong answers (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-15-wrong-answers.md",
        blurb: "Archived review lab, now part of Campaign 5. Catch a rogue DHCP server and forged DNS answers, then switch on DHCP snooping." },
      { slug: "apcyb-16-flood-tank", nav: "Lab 16: Flood tank (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-16-flood-tank.md",
        blurb: "Archived review lab, now part of Campaign 5. Watch MAC flooding and a broadcast ICMP surge in an isolated tank, then set the limits that stop them." },
      { slug: "apcyb-17-write-the-policy", nav: "Lab 17: Write the policy (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-17-write-the-policy.md",
        blurb: "Archived review lab, now part of Campaign 6. Write Snapgram's network device policies, audit the lab gear against them and fix the gaps." },
      { slug: "apcyb-18-shelter-wifi", nav: "Lab 18: Shelter Wi-Fi (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-18-shelter-wifi.md",
        blurb: "Archived review lab, now part of Campaign 6. Configure ap-01 securely and place detective controls that catch a misbehaving guest." },
      { slug: "apcyb-19-remote-door", nav: "Lab 19: Remote door (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-19-remote-door.md",
        blurb: "Archived review lab, now part of Campaign 6. Build a VPN for a remote worker and prove what it protects and what it doesn't." },
      { slug: "apcyb-20-three-lans-one-hull", nav: "Lab 20: Three LANs, one hull (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-20-three-lans-one-hull.md",
        blurb: "Archived review lab, now part of Campaign 7. Split one network into three VLANs and prove the isolation." },
      { slug: "apcyb-21-two-firewalls", nav: "Lab 21: Two firewalls for the clinic (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-21-two-firewalls.md",
        blurb: "Archived review lab, now part of Campaign 7. Write ordered firewall rules from written requirements and test them with the red team." },
      { slug: "apcyb-22-signature-or-anomaly", nav: "Lab 22: Signature or anomaly (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-22-signature-or-anomaly.md",
        blurb: "Archived review lab, now part of Campaign 7. Write a signature rule and an anomaly threshold for the same attack and compare what each catches and misses." },
      { slug: "apcyb-23-device-inventory", nav: "Lab 23: Device inventory (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-23-device-inventory.md",
        blurb: "Archived review lab, now part of Campaign 8. Find and classify every device on the range and rate each one's risk by criticality and data." },
      { slug: "apcyb-24-malware-zoo", nav: "Lab 24: Malware zoo (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-24-malware-zoo.md",
        blurb: "Archived review lab, now part of Campaign 8. Classify malware by behavior with harmless stand-ins and catch the antivirus test file with scheduled scans." },
      { slug: "apcyb-25-connected-tractor", nav: "Lab 25: The connected tractor (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-25-connected-tractor.md",
        blurb: "Archived review lab, now part of Campaign 8. Assess an IoT controller, harden it and prove the fixes with a rescan." },
      { slug: "apcyb-26-patch-day", nav: "Lab 26: Patch day (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-26-patch-day.md",
        blurb: "Archived review lab, now part of Campaign 9. Match outdated software to known flaws, patch it through the closed lab's update path and prove the fix." },
      { slug: "apcyb-27-harden-the-host", nav: "Lab 27: Harden the host (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-27-harden-the-host.md",
        blurb: "Archived review lab, now part of Campaign 9. Score a Linux endpoint with a hardening audit, close what it finds and score it again." },
      { slug: "apcyb-28-lock-the-door", nav: "Lab 28: Lock the door (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-28-lock-the-door.md",
        blurb: "Archived review lab, now part of Campaign 10. Set password and lockout policy to match a written policy, then let the red team test it." },
      { slug: "apcyb-29-second-factor", nav: "Lab 29: Second factor (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-29-second-factor.md",
        blurb: "Archived review lab, now part of Campaign 10. Add a one-time-code second factor to sign-in and watch a stolen password stop working." },
      { slug: "apcyb-30-endpoint-watch", nav: "Lab 30: Endpoint watch (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-30-endpoint-watch.md",
        blurb: "Archived review lab, now part of Campaign 11. Choose detection for three different devices and measure speed, false alarms and blind spots." },
      { slug: "apcyb-31-read-the-logs", nav: "Lab 31: Read the logs (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-31-read-the-logs.md",
        blurb: "Archived review lab, now part of Campaign 11. Investigate a compromised machine from the inside and report the indicators." },
      { slug: "apcyb-32-lost-laptop", nav: "Lab 32: Lost laptop (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-32-lost-laptop.md",
        blurb: "Archived review lab, now part of Campaign 12. Read everything on an unencrypted drive, then encrypt files and a whole drive and try again." },
      { slug: "apcyb-33-key-length-race", nav: "Lab 33: Key length race (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-33-key-length-race.md",
        blurb: "Archived review lab, now part of Campaign 12. Brute-force tiny keys, time them, and work out why real keys are long." },
      { slug: "apcyb-34-need-to-know", nav: "Lab 34: Need to know (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-34-need-to-know.md",
        blurb: "Archived review lab, now part of Campaign 12. Set Linux permissions and ACLs for made-up staff, then catch access to a honeypot file." },
      { slug: "apcyb-35-breach-response", nav: "Lab 35: Breach response (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-35-breach-response.md",
        blurb: "Archived review lab, now part of Campaign 15. Run the response to a made-up store breach: scope the regulated data, contain it and write the notifications." },
      { slug: "apcyb-36-sealed-messages", nav: "Lab 36: Sealed messages (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-36-sealed-messages.md",
        blurb: "Archived review lab, now part of Campaign 13. Exchange keys and encrypted files across the lab network and catch a tampered file by its hash." },
      { slug: "apcyb-37-certificates", nav: "Lab 37: Certificates (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-37-certificates.md",
        blurb: "Archived review lab, now part of Campaign 13. Run a lab certificate authority, put the store on HTTPS and see what an on-path attacker's fake certificate looks like." },
      { slug: "apcyb-38-store-audit", nav: "Lab 38: Store audit (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-38-store-audit.md",
        blurb: "Archived review lab, now part of Campaign 14. Audit WorstBuy's web store for broken access control and exposed data, then write its security policies." },
      { slug: "apcyb-39-clean-the-inputs", nav: "Lab 39: Clean the inputs (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-39-clean-the-inputs.md",
        blurb: "Archived review lab, now part of Campaign 14. Find SQL injection, XSS and traversal in web logs, then switch on input handling and attack again." },
      { slug: "apcyb-40-secure-by-design-sprint", nav: "Lab 40: Secure by design sprint (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-40-secure-by-design-sprint.md",
        blurb: "Archived review lab, now part of Campaign 14. Fix a small vulnerable web app the right way, then hand it to the red team." },
      { slug: "apcyb-41-tripwires", nav: "Lab 41: Tripwires (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-41-tripwires.md",
        blurb: "Archived review lab, now part of Campaign 15. Deploy a honeypot and file-integrity checks, then measure how fast each catches the red team." },
      { slug: "apcyb-42-log-hunt", nav: "Lab 42: Log hunt (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-42-log-hunt.md",
        blurb: "Archived review lab, now part of Campaign 15. Hunt a week of made-up web logs for injection, traversal and overflow attempts and write the detections." },
      { slug: "apcyb-43-red-vs-blue", nav: "Lab 43: Red vs Blue: Defend Snapgram (review)", repo: "parallax-labs-hq/vela", path: "docs/labs/apcyb/archive/lab-43-red-vs-blue.md",
        blurb: "Archived review lab, now part of Campaign 16. Capstone: harden and defend a whole range against a time-boxed red team and score detection coverage." }
    ] },
    { label: "Admin guides", guides: [
      { slug: "existing-network", nav: "Vela on an existing network", repo: "parallax-labs-hq/vela", path: "docs/existing-network.md",
        blurb: "Deploy Vela on an established production network: authorization, data sources, sensor placement." },
      { slug: "external-networks", nav: "External networks (design)", repo: "parallax-labs-hq/vela", path: "docs/external-networks.md",
        blurb: "Technical design: discovery, telemetry and Volenti-authorized testing on networks Vela did not build." }
    ] },
    { label: "Decisions", guides: [
      { slug: "0001-hardware-topology", nav: "0001 Hardware and topology", repo: "parallax-labs-hq/vela", path: "docs/decisions/0001-hardware-topology.md",
        blurb: "Sensor hardware and network topology (dated record; its \"station\" is today's sensor kit)." },
      { slug: "0002-detego-pipeline", nav: "0002 Detego pipeline", repo: "parallax-labs-hq/vela", path: "docs/decisions/0002-detego-pipeline.md",
        blurb: "Suricata, Vector and a small SQLite store." },
      { slug: "0006-red-sandbox", nav: "0006 RED sandbox", repo: "parallax-labs-hq/vela", path: "docs/decisions/0006-red-sandbox.md",
        blurb: "How the red-team sandbox stays sealed, and which attack tools it allows first." }
    ] },
    { label: "Handoffs", guides: [
      { slug: "handoff-phase-1", nav: "Phase 1", repo: "parallax-labs-hq/vela", path: "handoffs/phase-1.md",
        blurb: "Where Phase 1 stands and what comes next." },
      { slug: "handoff-phase-0b", nav: "Phase 0B", repo: "parallax-labs-hq/vela", path: "handoffs/phase-0b.md",
        blurb: "Hardware and topology decisions handed to Phase 1." }
    ] },
    { label: "Lab", guides: [
      { slug: "lab-rules", nav: "Lab rules", repo: "parallax-labs-hq/.github", path: "lab-rules.md",
        blurb: "Accounts, naming, data, git and commits for every repo." },
      { slug: "website-publishing", nav: "Website publishing", repo: "", path: "guides/website-publishing.md",
        sourceRepo: "parallax-labs-hq/parallax-labs.org", sourcePath: "site/guides/website-publishing.md",
        blurb: "How a push becomes the live site, and where the domain stands." }
    ] }
  ];

  var ALL = [];
  GROUPS.forEach(function (g) { g.guides.forEach(function (x) { x.group = g.label; ALL.push(x); }); });
  // Old links keep working after a guide is renamed.
  var OLD_SLUGS = { "minerva-range": "capitolium-range", "minerva-station": "capitolium-range", "reference-station": "reference-range", "station-builds": "range-builds", statio: "reference-range", "lab-0a": "capitolium-range", "lab-0b": "reference-range", "lab-0c": "animus-endpoint", "lab-kits": "range-builds", "provision-arx": "provision-vela-01",
    "apnet-01-sluggish-endpoint": "apnet-1-1-sluggish-endpoint", "apnet-02-lock-down-the-endpoint": "apnet-1-4-lock-down-the-endpoint", "apnet-03-map-the-shared-network": "apnet-2-2-map-the-shared-network", "apnet-04-computer-lab-disconnected": "apnet-p2-computer-lab-disconnected", "apnet-05-upgrade-the-wifi": "apnet-2-3a-upgrade-the-wifi", "apnet-06-guard-the-network": "apnet-2-6-guard-the-network", "apnet-07-plan-and-segment": "apnet-3-4-segment-and-subnet", "apnet-08-filter-between-zones": "apnet-3-5-filter-between-zones", "apnet-09-read-the-wire": "apnet-4-2-read-the-wire", "apnet-10-paths-and-failures": "apnet-4-4-paths-and-failures", "apnet-11-store-downtime-live": "apnet-p4-store-downtime-live", "apnet-12-game-day-network": "apnet-p3-game-day-network" };
  // Old links to sections that moved to another guide.
  var OLD_ANCHORS = { "auto-install-usb/step-4-install-a-device": "provision-vela-01/install-with-the-auto-install-usb",
    "auto-install-usb/step-5-first-start-the-device-sets-itself-up": "provision-vela-01/install-with-the-auto-install-usb",
    "auto-install-usb/step-6-finish-in-the-devices-guide": "provision-vela-01/install-with-the-auto-install-usb",
    "auto-install-device": "provision-vela-01/install-with-the-auto-install-usb",
    "auto-install-usb/step-1-set-up-debian-on-windows-once-per-windows-pc": "auto-install-usb/step-1-set-up-debian",
    "auto-install-usb/step-1-debian-inside-windows-check-install-only-if-missing": "auto-install-usb/step-1-set-up-debian",
    "auto-install-usb/step-2-build-the-image-on-the-windows-pc": "auto-install-usb/step-2-build-the-image",
    "auto-install-usb/step-3-write-the-image-to-the-usb-drive-windows": "auto-install-usb/step-3-write-the-image-to-the-usb-drive" };
  function bySlug(slug) { for (var i = 0; i < ALL.length; i++) if (ALL[i].slug === slug) return ALL[i]; return null; }
  function byRepoPath(repo, path) {
    for (var i = 0; i < ALL.length; i++) {
      var g = ALL[i];
      if ((g.repo === repo && g.path === path) || (g.sourceRepo === repo && g.sourcePath === path)) return g;
    }
    return null;
  }
  function srcRepo(g) { return g.sourceRepo || g.repo; }
  function srcPath(g) { return g.sourcePath || g.path; }
  function rawUrl(g) { return g.repo ? RAW + g.repo + "/main/" + g.path : "/" + g.path; }
  // GitHub's API serves a pushed guide at once; raw.githubusercontent.com can
  // serve the old copy for up to 5 minutes. The API allows 60 requests an
  // hour per address, so raw is the fallback (shared school networks).
  function fetchGuide(g) {
    var getRaw = function () {
      return fetch(rawUrl(g), { cache: "no-cache" }).then(function (r) {
        if (!r.ok) throw new Error(r.status + " " + r.statusText);
        return r.text();
      });
    };
    if (!g.repo) return getRaw();
    return fetch("https://api.github.com/repos/" + g.repo + "/contents/" + g.path + "?ref=main",
      { cache: "no-cache", headers: { Accept: "application/vnd.github.raw" } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .catch(getRaw);
  }
  function blobUrl(g) { return BLOB + srcRepo(g) + "/blob/main/" + srcPath(g); }

  // ---------- Student lab tags (docs/labs/labs.json + ui/learn/standards.js) ----------
  // One source of truth: each lab's tags are keys of Vela.standards.items.
  var LABS_URL = RAW + "parallax-labs-hq/vela/main/docs/labs/labs.json";
  var STD_URL = RAW + "parallax-labs-hq/vela/main/ui/learn/standards.js";
  var labData = null;
  function loadLabs() {
    if (labData) return labData;
    labData = Promise.all([
      fetch(LABS_URL, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }),
      fetch(STD_URL, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
    ]).then(function (res) {
      var win = {};
      new Function("window", res[1])(win);   // standards.js only defines data on window.Vela
      var std = win.Vela.standards, fw = {};
      std.frameworks.forEach(function (f) { fw[f.id] = f; });
      return { labs: res[0].labs || [], std: std, fw: fw };
    }).catch(function () { labData = null; return null; });
    return labData;
  }
  function tagChip(d, t) {
    var id = t.split(":")[0], code = t.split(":")[1] || "", f = d.fw[id];
    if (!f || !d.std.items[t]) return "";
    return '<span class="lab-tag tag-' + esc(id) + '" title="' + esc(f.name + " " + f.version + ": " + d.std.items[t]) + '">' +
      '<b>' + esc(f.short) + "</b> " + esc(code.replace("skill-", "Skill ")) + ' <span class="lab-tag-title">' + esc(d.std.items[t]) + "</span></span>";
  }
  function tagBlock(d, lab) {
    var by = {};
    lab.tags.forEach(function (t) { var id = t.split(":")[0]; (by[id] = by[id] || []).push(t); });
    var rows = d.std.frameworks.filter(function (f) { return by[f.id]; }).map(function (f) {
      return '<div class="lab-tag-row"><a class="lab-fw" href="' + esc(f.src) + '" target="_blank" rel="noopener">' + esc(f.name) + " · " + esc(f.version) + "</a>" +
        by[f.id].map(function (t) { return tagChip(d, t); }).join("") + "</div>";
    }).join("");
    return '<section class="lab-tags" aria-label="Course and certification objectives"><p class="lab-tags-head">Objectives this lab meets</p>' + rows + "</section>";
  }
  function labCatalog(d) {
    var on = {};
    var html = '<section class="lab-catalog" aria-label="All student labs"><p class="lab-tags-head">Filter labs by course or certification</p>' +
      '<div class="lab-filter" role="group">' + d.std.frameworks.map(function (f) {
        return '<button type="button" class="lab-filter-btn tag-' + esc(f.id) + '" data-fw="' + esc(f.id) + '" aria-pressed="false">' + esc(f.short) + "</button>";
      }).join("") + '<input type="search" class="lab-filter-q" placeholder="Objective, code or title" aria-label="Search objectives"></div>' +
      '<div class="lab-list"></div></section>';
    return { html: html, wire: function (root) {
      var list = root.querySelector(".lab-list"), q = root.querySelector(".lab-filter-q");
      function draw() {
        var fws = Object.keys(on).filter(function (k) { return on[k]; }), text = q.value.trim().toLowerCase();
        var hits = d.labs.filter(function (lab) {
          return lab.tags.some(function (t) {
            var okFw = !fws.length || fws.indexOf(t.split(":")[0]) >= 0;
            var okQ = !text || (t + " " + (d.std.items[t] || "")).toLowerCase().indexOf(text) >= 0;
            return okFw && okQ;
          }) || (!fws.length && !text);
        });
        list.innerHTML = hits.length ? hits.map(function (lab) {
          var shown = lab.tags.filter(function (t) { return !fws.length || fws.indexOf(t.split(":")[0]) >= 0; });
          return '<article class="lab-card"><h3><a href="#' + esc(lab.slug) + '">' + esc(lab.title) + "</a></h3>" +
            '<p class="lab-meta">' + esc(lab.status) + " · " + esc(String(lab.minutes)) + " min · " + esc(lab.mode) + " mode</p>" +
            '<div class="lab-tag-row">' + shown.map(function (t) { return tagChip(d, t); }).join("") + "</div></article>";
        }).join("") : '<p class="dim">No lab meets that filter yet.</p>';
      }
      root.addEventListener("click", function (e) {
        var b = e.target.closest(".lab-filter-btn"); if (!b) return;
        on[b.getAttribute("data-fw")] = !on[b.getAttribute("data-fw")];
        b.setAttribute("aria-pressed", on[b.getAttribute("data-fw")] ? "true" : "false");
        draw();
      });
      q.addEventListener("input", draw);
      draw();
    } };
  }
  // Course labs are educational material: they carry the AI Education mark
  // (parallax, 2026-12-15). Vela's own pages keep the Parallax Labs mark.
  var COURSES = {
    apnet: { name: "AP Networking", href: "/ai-edu/ap-networking-course/" },
    apcyb: { name: "AP Cybersecurity", href: "/ai-edu/ap-cybersecurity-course/" }
  };
  function courseMark(lab) {
    var c = COURSES[lab.course]; if (!c) return "";
    return '<a class="lab-course" href="' + esc(c.href) + '"><img src="/ai-edu/logo.svg" alt="" width="28" height="28">' +
      '<span><b>AI Education</b> · ' + esc(c.name) + " course lab</span></a>";
  }
  function decorateLab(g) {
    var lab0 = /^(lab|apnet|apcyb)-p?\d/.test(g.slug), cat = g.slug === "student-labs";
    if (!lab0 && !cat) return;
    loadLabs().then(function (d) {
      if (!d || current !== g) return;
      var src = article.querySelector(".source"); if (!src) return;
      var holder = document.createElement("div");
      if (cat) {
        var c = labCatalog(d); holder.innerHTML = c.html; src.parentNode.insertBefore(holder, src.nextSibling); c.wire(holder);
      } else {
        var lab = d.labs.filter(function (l) { return l.slug === g.slug; })[0];
        if (!lab) return;
        holder.innerHTML = courseMark(lab) + tagBlock(d, lab); src.parentNode.insertBefore(holder, src.nextSibling);
      }
    });
  }

  // ---------- Markdown (the subset our docs use) ----------

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function slugify(text) {
    return text.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "")
      .replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
  }

  function resolvePath(dir, rel) {
    var parts = (dir ? dir.split("/") : []).concat(rel.split("/"));
    var out = [];
    parts.forEach(function (p) {
      if (p === "..") out.pop();
      else if (p !== "." && p !== "") out.push(p);
    });
    return out.join("/");
  }

  function makeRenderer(guide) {
    var repo = srcRepo(guide);
    var path = srcPath(guide);
    var dir = path.indexOf("/") >= 0 ? path.slice(0, path.lastIndexOf("/")) : "";
    var usedIds = {};
    var headings = [], inPart = false;
    var taskCount = 0;
    var linked = {};
    var autoLink = guide.slug !== "official-links";

    function officialLinks(html) {
      if (!autoLink) return html;
      return html.split(/(<a[\s\S]*?<\/a>|<[^>]+>|\u0000\d+\u0000)/).map(function (part, k) {
        if (k % 2) return part;
        OFFICIAL.forEach(function (t) {
          if (linked[t[0]]) return;
          var term = esc(t[0]);
          var re = new RegExp("(^|[^\\w-])(" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![\\w-])");
          if (re.test(part)) {
            linked[t[0]] = true;
            part = part.replace(re, '$1<a class="official" href="' + t[1] + '" target="_blank" rel="noopener" title="Official site">$2</a>');
          }
        });
        return part;
      }).join("");
    }

    function href(url) {
      url = url.replace(/&amp;/g, "&");
      if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.indexOf("//") === 0) {
        return { url: url, external: true };
      }
      if (url.charAt(0) === "#") return { url: "#" + guide.slug + "/" + url.slice(1) };
      var hash = "";
      var h = url.indexOf("#");
      if (h >= 0) { hash = url.slice(h + 1); url = url.slice(0, h); }
      var target = resolvePath(dir, url);
      var g = byRepoPath(repo, target);
      if (g) return { url: "#" + g.slug + (hash ? "/" + hash : "") };
      return { url: BLOB + repo + "/blob/main/" + target + (hash ? "#" + hash : ""), external: true };
    }

    function inline(text, noAuto) {
      var codes = [];
      text = text.replace(/(`+)([\s\S]*?[^`])\1(?!`)/g, function (m, ticks, code) {
        codes.push("<code>" + esc(code.trim()) + "</code>");
        return "\u0000" + (codes.length - 1) + "\u0000";
      });
      text = esc(text);
      // <https://...> autolinks (escaped by now)
      text = text.replace(/&lt;(https?:\/\/[^\s&]+)&gt;/g, function (m, u) {
        return '<a href="' + u + '" target="_blank" rel="noopener">' + u + "</a>";
      });
      text = text.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, function (m, alt, u) {
        var r = href(u);
        if (!r.external) return alt;
        if (/github\.com\/.+\/blob\//.test(r.url)) r.url = r.url.replace(BLOB, RAW).replace("/blob/", "/");
        return '<img src="' + r.url + '" alt="' + alt + '" loading="lazy">';
      });
      text = text.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;[^&]*&quot;)?\)/g, function (m, label, u) {
        var r = href(u);
        var attrs = r.external ? ' target="_blank" rel="noopener"' : "";
        var mark = r.external ? '<span class="ext" aria-label="(opens in a new tab)">&nbsp;↗</span>' : "";
        return '<a href="' + esc(r.url) + '"' + attrs + ">" + label + mark + "</a>";
      });
      text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/__([^_]+)__/g, "<strong>$1</strong>")
        .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, "$1<em>$2</em>")
        .replace(/(^|[^_\w])_([^_\s][^_]*?)_(?!\w)/g, "$1<em>$2</em>")
        .replace(/~~([^~]+)~~/g, "<del>$1</del>")
        .replace(/ {2,}\n/g, "<br>\n");
      if (!noAuto) text = officialLinks(text);
      return text.replace(/\u0000(\d+)\u0000/g, function (m, n) { return codes[+n]; });
    }

    var RE_FENCE = /^(\s*)(`{3,}|~{3,})\s*([\w+-]*)/;
    var RE_HEAD = /^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/;
    var RE_HR = /^\s{0,3}([-*_])(\s*\1){2,}\s*$/;
    var RE_QUOTE = /^\s{0,3}>/;
    var RE_LIST = /^(\s*)([-*+]|\d+[.)])\s+/;
    var RE_TSEP = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/;
    // Fold: a <details> block in Markdown (GitHub renders it the same way).
    var RE_FOLD = /^\s{0,3}<details(\s[^>]*)?>\s*$/i;
    var RE_FOLD_END = /^\s{0,3}<\/details>\s*$/i;

    function indentOf(line) { return line.match(/^\s*/)[0].replace(/\t/g, "    ").length; }
    function isBlank(line) { return /^\s*$/.test(line); }
    function startsBlock(lines, i) {
      var l = lines[i];
      return RE_FENCE.test(l) || RE_FOLD.test(l) || RE_HEAD.test(l) || RE_HR.test(l) || RE_QUOTE.test(l) || RE_LIST.test(l) ||
        (l.indexOf("|") >= 0 && i + 1 < lines.length && RE_TSEP.test(lines[i + 1]));
    }
    function cells(row) {
      row = row.trim().replace(/^\|/, "").replace(/\|$/, "");
      var out = [], cur = "", inCode = false;
      for (var i = 0; i < row.length; i++) {
        var c = row.charAt(i);
        if (c === "`") inCode = !inCode;
        if (c === "\\" && row.charAt(i + 1) === "|") { cur += "|"; i++; continue; }
        if (c === "|" && !inCode) { out.push(cur.trim()); cur = ""; } else cur += c;
      }
      out.push(cur.trim());
      return out;
    }

    // Data-flow diagram: a ```flow block, one device per line:
    //   name | role | kind (endpoint, appliance or server) | what it does
    // and an optional last line "note: ...". GitHub shows it as plain text.
    var KINDS = { endpoint: "Endpoint", appliance: "Network appliance", server: "Server" };
    function flow(rows) {
      var nodes = [], note = "";
      rows.forEach(function (r) {
        if (/^\s*note:/i.test(r)) { note = r.replace(/^\s*note:\s*/i, ""); return; }
        var c = r.split("|").map(function (x) { return x.trim(); });
        if (c[0]) nodes.push(c);
      });
      var used = {};
      var html = '<figure class="flow" role="group" aria-label="Data flow"><ol class="flow-row">';
      nodes.forEach(function (c, k) {
        var kind = KINDS[c[2]] ? c[2] : "endpoint";
        used[kind] = true;
        if (k > 0) html += '<li class="flow-arrow" aria-hidden="true"><span></span></li>';
        html += '<li class="flow-node flow-' + kind + '"><span class="flow-kind">' + KINDS[kind] + "</span>" +
          '<span class="flow-name">' + esc(c[0]) + "</span>" +
          '<span class="flow-role">' + inline(c[1] || "") + "</span>" +
          (c[3] ? '<span class="flow-does">' + inline(c[3]) + "</span>" : "") + "</li>";
      });
      html += "</ol>";
      if (note) html += '<figcaption class="flow-note">' + inline(note) + "</figcaption>";
      html += '<p class="flow-legend">' + Object.keys(KINDS).filter(function (k) { return used[k]; }).map(function (k) {
        return '<span class="flow-key flow-' + k + '"><i></i>' + KINDS[k] + "</span>";
      }).join("") + "</p></figure>";
      return html;
    }

    // px Hack: a blockquote whose first line opens with **px Hack: Title.**
    // (GitHub shows a bold-led quote) becomes the magenta px Hack callout.
    var RE_HACK = /^\*\*px Hack\b[:.]?\s*([^*]*?)\*\*\s*(.*)$/;
    var PX_MARK = '<svg class="px-hack-mark" viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">' +
      '<path d="M4 26 L16 6 L28 26" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="4" cy="26" r="3"/><circle cx="16" cy="6" r="3"/><circle cx="28" cy="26" r="3"/></svg>';
    function pxHack(title, body) {
      title = title.replace(/[.:]\s*$/, "").trim();
      return '<aside class="px-hack" aria-label="px Hack' + (title ? ": " + esc(title) : "") + '">' +
        '<div class="px-hack-head">' + PX_MARK + '<span class="px-hack-label">px Hack</span>' +
        (title ? '<span class="px-hack-title">' + inline(title, true) + "</span>" : "") +
        '</div><div class="px-hack-body">' + blocks(body) + "</div></aside>";
    }

    // <details> + <summary><b>Title.</b> one-line gist</summary> + Markdown body + </details>
    // becomes a fold: one line when closed, the full note when opened.
    function fold(lines, i, out) {
      var open = /\sopen\b/i.test(lines[i].match(RE_FOLD)[1] || "");
      var body = [], depth = 1;
      i++;
      while (i < lines.length) {
        if (RE_FOLD.test(lines[i])) depth++;
        else if (RE_FOLD_END.test(lines[i]) && --depth === 0) { i++; break; }
        body.push(lines[i]);
        i++;
      }
      var summary = "";
      var j = 0;
      while (j < body.length && isBlank(body[j])) j++;
      if (j < body.length && /^\s*<summary>/i.test(body[j])) {
        var sum = [];
        for (; j < body.length; j++) {
          sum.push(body[j]);
          if (/<\/summary>/i.test(body[j])) { j++; break; }
        }
        summary = sum.join(" ").replace(/^\s*<summary>|<\/summary>[\s\S]*$/gi, "");
        body = body.slice(j);
      }
      summary = summary.replace(/<\/?(b|strong)>/gi, "**").replace(/<[^>]+>/g, "").trim();
      var t = summary.match(/^\*\*([\s\S]+?)\*\*\s*([\s\S]*)$/);
      var title = inline(t ? t[1] : (summary || "Details"), true), gist = t ? inline(t[2], true) : "";
      var id = slugify(title) || "note", base = id, n = 1;
      while (usedIds[id]) id = base + "-" + (n++);
      usedIds[id] = true;
      out.push('<details class="fold" id="' + id + '"' + (open ? " open" : "") + "><summary>" +
        '<span class="fold-title">' + title + "</span>" +
        (gist ? '<span class="fold-gist">' + gist + "</span>" : "") +
        '</summary><div class="fold-body">' + blocks(body) + "</div></details>");
      return i;
    }

    // Two or more folds in a row share a toolbar (open all / close all) and,
    // on wide screens, sit side by side while closed.
    function groupFolds(out) {
      var res = [], run = [];
      function flush() {
        if (run.length > 1) {
          res.push('<div class="fold-group"><div class="fold-bar"><span>' + run.length +
            ' notes</span><button type="button" class="fold-all" data-fold-all>Open all</button></div>' +
            run.join("\n") + "</div>");
        } else if (run.length) res.push(run[0]);
        run = [];
      }
      out.forEach(function (h) {
        if (h.indexOf('<details class="fold"') === 0) run.push(h); else { flush(); res.push(h); }
      });
      flush();
      return res;
    }

    function readFence(lines, i) {
      var m = lines[i].match(RE_FENCE), fence = m[2], ind = m[1].length, code = [];
      i++;
      while (i < lines.length && !(lines[i].trim().indexOf(fence) === 0 && lines[i].trim().replace(/[`~]/g, "") === "")) {
        code.push(lines[i].slice(Math.min(ind, indentOf(lines[i]))));
        i++;
      }
      return { lang: m[3], code: code, next: i + 1 };
    }
    function codeBlock(lang, text, extra) {
      return '<div class="code-block"><div class="code-bar"><span>' + esc(lang || "text") + "</span><span>" + (extra || "") +
        '<button type="button" class="copy" data-copy>Copy</button></span></div><pre><code>' + esc(text) + "</code></pre></div>";
    }
    function plainCell(c) { return c.replace(/[*`_]/g, "").trim().toLowerCase(); }

    // Options table + command: each row is an option the command can take.
    //   | Option | Fill in | What it does |
    //   | **--asset** | Diabolus | ... |          a value: a text field
    //   | **--metasploit** | on or off | ... |    a switch: a check box
    //   | **--name** | sen-RT1 (required) | ... | always in the command
    // GitHub shows the plain table and the command as written.
    function optionForm(rows, lang, cmd) {
      var first = cmd.split("\n")[0], toks = first.trim().split(/\s+/);
      var html = '<div class="cmd-builder" data-cmd-builder data-base="' + esc(cmd) + '">' +
        '<div class="cmd-options" role="group" aria-label="Options for the command below">' +
        '<p class="cmd-hint">Fill in the options you need. The command below updates as you type, and Copy copies the filled-in version.</p>';
      rows.forEach(function (r) {
        var flag = (r[0] || "").replace(/[*`]/g, "").trim();
        if (!flag) return;
        var ex = (r[1] || "").replace(/[*`]/g, "").trim();
        var req = /\(required\)/i.test(ex);
        ex = ex.replace(/\(required\)/i, "").trim();
        var sw = /^on or off$/i.test(ex);
        var at = toks.indexOf(flag), inBase = at >= 0;
        var baseVal = inBase && !sw ? (toks[at + 1] || "") : "";
        // ALL-CAPS words in the command (LAB-PORT) are placeholders to replace, not values.
        var isPlaceholder = /^[A-Z][A-Z0-9-]+$/.test(baseVal);
        html += '<div class="cmd-opt' + (sw ? " is-switch" : "") + '" data-opt="' + esc(flag) + '"' + (sw ? " data-switch" : "") +
          (inBase ? ' data-in-base' : "") + ' data-default="' + esc(baseVal || ex) + '">' +
          '<label class="cmd-flag"><input type="checkbox" data-opt-on' + (inBase || req ? " checked" : "") + (req ? " disabled" : "") +
          "> <code>" + esc(flag) + "</code></label>" +
          (sw ? '<span class="cmd-switch">' + (req ? "always on" : "on or off") + "</span>"
              : '<input type="text" class="cmd-val" data-opt-val spellcheck="false" autocomplete="off" placeholder="' + esc(ex || baseVal) +
                '" value="' + esc(isPlaceholder ? "" : baseVal) + '" aria-label="Value for ' + esc(flag) + '">') +
          '<span class="cmd-note">' + inline(r[2] || "") + (req ? ' <em class="cmd-req">Required.</em>' : "") + "</span></div>";
      });
      return html + "</div>" + codeBlock(lang, cmd, '<button type="button" class="copy cmd-reset" data-cmd-reset>Reset</button>') + "</div>";
    }

    function blocks(lines) {
      var out = [];
      var i = 0;
      while (i < lines.length) {
        var line = lines[i];
        var m;
        if (isBlank(line)) { i++; continue; }

        if (RE_FENCE.test(line)) {
          var f = readFence(lines, i);
          i = f.next;
          if (f.lang === "flow") { out.push(flow(f.code)); continue; }
          out.push(codeBlock(f.lang, f.code.join("\n")));
          continue;
        }

        if ((m = line.match(RE_HEAD))) {
          var level = m[1].length, html = inline(m[2], true);
          var id = slugify(html) || "section", base = id, n = 1;
          while (usedIds[id]) id = base + "-" + (n++);
          usedIds[id] = true;
          if (level === 1 && headings.length === 0 && !guide.title) { guide.title = html; i++; continue; }
          // Contents: every h2, plus the h3 steps inside a "Part ..." section.
          if (level === 2) { inPart = /^Part\b/.test(m[2]); headings.push({ id: id, html: html, level: 2 }); }
          if (level === 3 && inPart) headings.push({ id: id, html: html, level: 3 });
          out.push("<h" + level + ' id="' + id + '"><a class="anchor" href="#' + guide.slug + "/" + id +
            '" aria-hidden="true" tabindex="-1">#</a>' + html + "</h" + level + ">");
          i++;
          continue;
        }

        if (RE_HR.test(line)) { out.push("<hr>"); i++; continue; }

        if (RE_FOLD.test(line)) { i = fold(lines, i, out); continue; }
        if (RE_FOLD_END.test(line)) { i++; continue; }

        if (RE_QUOTE.test(line)) {
          var q = [];
          while (i < lines.length && !isBlank(lines[i]) && (RE_QUOTE.test(lines[i]) || !startsBlock(lines, i))) {
            q.push(lines[i].replace(/^\s{0,3}>\s?/, ""));
            i++;
          }
          var hack = q.length ? q[0].match(RE_HACK) : null;
          if (hack) { q[0] = hack[2]; out.push(pxHack(hack[1], q)); continue; }
          out.push("<blockquote>" + blocks(q) + "</blockquote>");
          continue;
        }

        if (line.indexOf("|") >= 0 && i + 1 < lines.length && RE_TSEP.test(lines[i + 1])) {
          var head = cells(line), rows = [];
          i += 2;
          while (i < lines.length && !isBlank(lines[i]) && lines[i].indexOf("|") >= 0) { rows.push(cells(lines[i])); i++; }
          // Long labels in the first column wrap; short names (sen-N1, adm-01) stay on one line.
          // An options table ("Option | Fill in | What it does") right before a code
          // block becomes fields that fill in that command (see optionForm).
          if (plainCell(head[0]) === "option" && plainCell(head[1] || "") === "fill in") {
            var k = i;
            while (k < lines.length && isBlank(lines[k])) k++;
            if (k < lines.length && RE_FENCE.test(lines[k])) {
              var cf = readFence(lines, k);
              i = cf.next;
              out.push(optionForm(rows, cf.lang, cf.code.join("\n")));
              continue;
            }
          }
          var longFirst = rows.concat([head]).some(function (r) { return (r[0] || "").replace(/[*`]/g, "").length > 36; });
          var t = '<div class="table-wrap"><table' + (longFirst ? ' class="wrap-first"' : "") + '><thead><tr>' +
            head.map(function (c) { return "<th>" + inline(c) + "</th>"; }).join("") + "</tr></thead><tbody>";
          rows.forEach(function (r) {
            t += "<tr>" + head.map(function (_, k) { return "<td>" + inline(r[k] || "") + "</td>"; }).join("") + "</tr>";
          });
          out.push(t + "</tbody></table></div>");
          continue;
        }

        if (RE_LIST.test(line)) { i = list(lines, i, out); continue; }

        var para = [];
        while (i < lines.length && !isBlank(lines[i]) && (para.length === 0 || !startsBlock(lines, i))) {
          para.push(lines[i].replace(/^\s+/, ""));
          i++;
        }
        out.push("<p>" + inline(para.join("\n")) + "</p>");
      }
      return groupFolds(out).join("\n");
    }

    function list(lines, i, out) {
      var first = lines[i].match(RE_LIST);
      var base = indentOf(first[1]);
      var ordered = /\d/.test(first[2]);
      var start = ordered ? parseInt(first[2], 10) : 1;
      var items = [], loose = false;
      while (i < lines.length) {
        var m = lines[i].match(RE_LIST);
        if (!m || indentOf(m[1]) !== base || /\d/.test(m[2]) !== ordered) break;
        var contentCol = m[0].length;
        var body = [lines[i].slice(m[0].length)];
        i++;
        while (i < lines.length) {
          var l = lines[i];
          if (isBlank(l)) {
            var j = i + 1;
            while (j < lines.length && isBlank(lines[j])) j++;
            if (j < lines.length && indentOf(lines[j]) > base) {
              loose = loose || !RE_LIST.test(lines[j]) || indentOf(lines[j]) < contentCol;
              for (; i < j; i++) body.push("");
              continue;
            }
            break;
          }
          var ind = indentOf(l);
          if (ind > base) { body.push(l.replace(/^\s+/, function (s) { return s.length > contentCol ? s.slice(contentCol) : ""; })); i++; continue; }
          if (RE_LIST.test(l) || startsBlock(lines, i)) break;
          body.push(l.trim());
          i++;
        }
        items.push(body);
        if (i < lines.length && isBlank(lines[i])) {
          var k = i;
          while (k < lines.length && isBlank(lines[k])) k++;
          var nm = k < lines.length && lines[k].match(RE_LIST);
          if (nm && indentOf(nm[1]) === base && /\d/.test(nm[2]) === ordered) { loose = true; i = k; } else break;
        }
      }
      var tag = ordered ? "ol" : "ul";
      var html = "<" + tag + (ordered && start !== 1 ? ' start="' + start + '"' : "") + ">";
      items.forEach(function (body) {
        var task = body[0].match(/^\[( |x|X)\]\s+/);
        if (task) body[0] = body[0].slice(task[0].length);
        var inner = blocks(body);
        if (!loose) inner = inner.replace(/^<p>([\s\S]*?)<\/p>/, "$1");
        if (task) {
          var key = taskCount++;
          html += '<li class="task"><label><input type="checkbox" data-task="' + key + '"' +
            (task[1] !== " " ? " checked" : "") + "> <span>" + inner + "</span></label></li>";
        } else {
          html += "<li>" + inner + "</li>";
        }
      });
      out.push(html + "</" + tag + ">");
      return i;
    }

    return {
      render: function (src) {
        var html = blocks(src.replace(/\r\n?/g, "\n").replace(/<!--[\s\S]*?-->/g, "").split("\n"));
        return { html: html, headings: headings };
      }
    };
  }

  // ---------- Page ----------

  var nav = document.querySelector("[data-guides-nav]");
  var article = document.querySelector("[data-guide]");
  var menuButton = document.querySelector("[data-menu]");
  var current = null;
  var cache = {};
  var collapsedGroups = {};   // nav group label -> true when folded
  GROUPS.forEach(function (g) { if (g.folded) collapsedGroups[g.label] = true; });  // groups that start folded
  var tocFolded = false;      // contents list of the open guide folded

  function buildNav(active, headings) {
    var html = '<a class="nav-home' + (active ? "" : " is-active") + '" href="#">All guides</a>';
    GROUPS.forEach(function (g) {
      var folded = !!collapsedGroups[g.label];
      html += '<p class="nav-group' + (folded ? " is-collapsed" : "") + '" role="button" tabindex="0" aria-expanded="' + (!folded) + '" data-group="' + esc(g.label) + '">' + esc(g.label) + "</p><ul>";
      g.guides.forEach(function (x) {
        var on = active && active.slug === x.slug;
        html += "<li" + (on && tocFolded ? ' class="toc-collapsed"' : "") + '><a href="#' + x.slug + '"' + (on ? ' class="is-active" aria-current="page"' : "") + ">" + esc(x.nav) + "</a>";
        if (on && headings && headings.length) {
          html += '<ul class="nav-toc">' + headings.map(function (h) {
            return '<li' + (h.level === 3 ? ' class="toc-sub"' : "") + '><a href="#' + x.slug + "/" + h.id + '" data-toc="' + h.id + '">' + h.html.replace(/<a[^>]*>|<\/a>|<span class="ext"[^>]*>.*?<\/span>/g, "") + "</a></li>";
          }).join("") + "</ul>";
        }
        html += "</li>";
      });
      html += "</ul>";
    });
    nav.innerHTML = html;
  }

  // Right rail on wide screens: sticky "On this page" list of the guide's steps.
  var rail = document.createElement("aside");
  rail.className = "guide-rail";
  rail.setAttribute("aria-label", "On this page");
  document.querySelector(".guides-layout").appendChild(rail);
  function buildRail(g, headings) {
    if (!g || !headings || !headings.length) { rail.innerHTML = ""; rail.hidden = true; return; }
    rail.hidden = false;
    rail.innerHTML = '<p class="rail-title">On this page</p><ol>' + headings.map(function (h) {
      return '<li' + (h.level === 3 ? ' class="toc-sub"' : ' class="toc-top"') + '><a href="#' + g.slug + "/" + h.id + '" data-toc="' + h.id + '">' +
        h.html.replace(/<a[^>]*>|<\/a>|<span class="ext"[^>]*>.*?<\/span>/g, "") + "</a></li>";
    }).join("") + "</ol>";
  }

  function landing() {
    current = null;
    buildRail(null);
    document.title = "Guides · Parallax Labs";
    buildNav(null);
    var html = '<p class="eyebrow">Guides</p><h1>Everything you need to follow along</h1>' +
      '<p class="lede">Runbooks, decisions and handoffs from the Parallax Labs repos, in one place. ' +
      "Each guide loads straight from GitHub, so it is always the latest version.</p>";
    GROUPS.forEach(function (g) {
      html += "<h2>" + esc(g.label) + '</h2><ul class="guide-list">';
      g.guides.forEach(function (x) {
        html += '<li><a href="#' + x.slug + '"><span class="gl-title">' + esc(x.nav) + '</span><span class="gl-blurb">' + esc(x.blurb) + "</span></a></li>";
      });
      html += "</ul>";
    });
    article.innerHTML = html;
    window.scrollTo(0, 0);
  }

  function neighbours(g) {
    var i = ALL.indexOf(g);
    var html = '<nav class="pager" aria-label="More guides">';
    if (i > 0) html += '<a class="prev" href="#' + ALL[i - 1].slug + '"><span>Previous</span>' + esc(ALL[i - 1].nav) + "</a>";
    if (i < ALL.length - 1) html += '<a class="next" href="#' + ALL[i + 1].slug + '"><span>Next</span>' + esc(ALL[i + 1].nav) + "</a>";
    return html + "</nav>";
  }

  function scrollToAnchor(anchor) {
    var el = anchor && document.getElementById(anchor);
    for (var f = el; f && f !== article; f = f.parentElement) if (f.tagName === "DETAILS") f.open = true;
    if (el) el.scrollIntoView(); else window.scrollTo(0, 0);
  }

  // Student guides (AP Cybersecurity and AP Networking campaigns and review labs) get a
  // comic page layout with art panels from the art library (comic.js, shared with the
  // course sites). Lists of guides (the year, the review list) stay plain.
  var panelPools = {};
  function comicCourse(g) {
    var m = /^(apcyb|apnet)-/.exec(g.slug || "");
    return m && !/-(labs|review-labs)$/.test(g.slug) && window.PxComic ? m[1] : null;
  }
  function loadPanels(course) {
    if (!course) return Promise.resolve(null);
    if (!panelPools[course]) {
      var base = "/assets/art/panels/" + course + "/";
      panelPools[course] = fetch(base + "panels.json").then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (list) { return list.map(function (p) { return { src: base + p.file, family: p.family, fx: p.fx, fy: p.fy }; }); })
        .catch(function () { panelPools[course] = null; return null; });
    }
    return panelPools[course];
  }
  var COMIC_KICKER = { apcyb: "AP Cybersecurity", apnet: "AP Networking" };

  function show(g, anchor) {
    if (current !== g) tocFolded = false;
    current = g;
    buildNav(g);
    buildRail(null);
    article.innerHTML = '<p class="loading">Loading ' + esc(g.nav) + "…</p>";
    var p = cache[g.slug] ? Promise.resolve(cache[g.slug]) :
      fetchGuide(g);
    var course = comicCourse(g);
    Promise.all([p, loadPanels(course)]).then(function (res) {
      var text = res[0], pool = res[1];
      if (current !== g) return;
      cache[g.slug] = text;
      g.title = null;
      var out = makeRenderer(g).render(text);
      article.classList.toggle("comic", !!pool);
      article.classList.remove("cx-apcyb", "cx-apnet");
      if (pool) {
        article.classList.add("cx-" + course);
        out.html = window.PxComic.layout(out.html, { pool: pool, seed: g.slug, kicker: COMIC_KICKER[course] + " · " + g.nav.replace(/\s*\((draft|review|capstone draft)\)$/, ""), closer: "End of mission file" });
      }
      document.title = (g.title ? g.title.replace(/<[^>]+>/g, "") : g.nav) + " · Parallax Labs guides";
      article.innerHTML = '<p class="eyebrow">' + esc(g.group) + "</p>" +
        "<h1>" + (g.title || esc(g.nav)) + "</h1>" +
        '<p class="source">From <code>' + esc(srcRepo(g).split("/")[1] + "/" + srcPath(g)) + '</code> · <a href="' + blobUrl(g) +
        '" target="_blank" rel="noopener">View or edit on GitHub ↗</a>' +
        (g.slug !== "official-links" ? ' · <a href="#official-links">Official download links</a>' : "") + "</p>" +
        out.html + neighbours(g);
      foldReference();
      decorateLab(g);
      buildNav(g, out.headings);
      buildRail(g, out.headings);
      restoreTasks(g);
      restoreForms(g);
      scrollToAnchor(anchor);
      watchHeadings();
    }).catch(function (err) {
      if (current !== g) return;
      article.innerHTML = '<p class="eyebrow">' + esc(g.group) + "</p><h1>" + esc(g.nav) + "</h1>" +
        '<p class="notice">This guide did not load (' + esc(String(err.message || err)) + "). " +
        'Read it on GitHub instead: <a href="' + blobUrl(g) + '">' + esc(srcPath(g)) + "</a>.</p>";
    });
  }

  function route() {
    var h = decodeURIComponent(location.hash.replace(/^#/, ""));
    if (OLD_ANCHORS[h]) { location.replace("#" + OLD_ANCHORS[h]); return; }
    var slash = h.indexOf("/");
    var slug = slash >= 0 ? h.slice(0, slash) : h;
    var anchor = slash >= 0 ? h.slice(slash + 1) : "";
    document.body.classList.remove("nav-open");
    if (menuButton) menuButton.setAttribute("aria-expanded", "false");
    var g = bySlug(OLD_SLUGS[slug] || slug);
    if (!g) return landing();
    if (current === g && cache[g.slug]) return scrollToAnchor(anchor);
    show(g, anchor);
  }

  // A "## Reference" section starts folded; click its title to open or close it.
  function foldReference() {
    var h = article.querySelector("h2#reference");
    if (!h) return;
    var box = document.createElement("details");
    box.className = "reference";
    var sum = document.createElement("summary");
    sum.innerHTML = h.innerHTML;
    box.appendChild(sum);
    var next = h.nextSibling;
    while (next && !(next.classList && next.classList.contains("pager"))) {
      var move = next; next = next.nextSibling; box.appendChild(move);
    }
    box.id = "reference";
    h.parentNode.replaceChild(box, h);
  }

  // Checklists remember their ticks on this device.
  function taskKey(g, n) { return "parallax-guides:" + g.slug + ":" + n; }
  function restoreTasks(g) {
    article.querySelectorAll("[data-task]").forEach(function (box) {
      try {
        var v = localStorage.getItem(taskKey(g, box.getAttribute("data-task")));
        if (v !== null) box.checked = v === "1";
      } catch (e) { /* storage blocked */ }
    });
  }

  // Highlight the section you are reading in the left nav.
  var observer = null;
  function watchHeadings() {
    if (observer) observer.disconnect();
    if (!("IntersectionObserver" in window)) return;
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        document.querySelectorAll(".guides-nav [data-toc], .guide-rail [data-toc]").forEach(function (a) {
          a.classList.toggle("is-reading", a.getAttribute("data-toc") === e.target.id);
        });
        var on = rail.querySelector(".is-reading");
        if (on && rail.scrollHeight > rail.clientHeight) on.scrollIntoView({ block: "nearest" });
      });
    }, { rootMargin: "-80px 0px -70% 0px" });
    article.querySelectorAll("h2[id], h3[id]").forEach(function (h) { observer.observe(h); });
  }

  article.addEventListener("change", function (e) {
    var box = e.target;
    if (!current || !box.hasAttribute("data-task")) return;
    try { localStorage.setItem(taskKey(current, box.getAttribute("data-task")), box.checked ? "1" : "0"); } catch (err) { /* storage blocked */ }
  });

  // Fold groups: one button opens or closes every note in the group.
  function syncFoldBar(group) {
    var all = group.querySelectorAll(":scope > details.fold");
    var open = group.querySelectorAll(":scope > details.fold[open]").length;
    var btn = group.querySelector("[data-fold-all]");
    if (btn) btn.textContent = open === all.length ? "Close all" : "Open all";
  }
  article.addEventListener("toggle", function (e) {
    var g = e.target.parentElement;
    if (g && g.classList && g.classList.contains("fold-group")) syncFoldBar(g);
  }, true);
  article.addEventListener("click", function (e) {
    var all = e.target.closest("[data-fold-all]");
    if (!all) return;
    var group = all.closest(".fold-group");
    var openIt = all.textContent === "Open all";
    group.querySelectorAll(":scope > details.fold").forEach(function (d) { d.open = openIt; });
    syncFoldBar(group);
  });
  // Printing shows every fold opened.
  window.addEventListener("beforeprint", function () {
    article.querySelectorAll("details").forEach(function (d) { d.setAttribute("data-was", d.open ? "1" : ""); d.open = true; });
  });
  window.addEventListener("afterprint", function () {
    article.querySelectorAll("details[data-was]").forEach(function (d) { d.open = d.getAttribute("data-was") === "1"; d.removeAttribute("data-was"); });
  });

  // ---------- Options that fill in a command ----------
  // What was typed is remembered on this device, per guide and command, so
  // the page still has it after a restart (adm-01's guide restarts the PC
  // between its setup and check steps).
  function formKey(g, box) {
    var all = article.querySelectorAll("[data-cmd-builder]");
    return "parallax-guides:" + g.slug + ":cmd:" + Array.prototype.indexOf.call(all, box);
  }
  function saveForm(box) {
    if (!current) return;
    var data = {};
    box.querySelectorAll("[data-opt]").forEach(function (row) {
      var on = row.querySelector("[data-opt-on]"), val = row.querySelector("[data-opt-val]");
      data[row.getAttribute("data-opt")] = { on: on.checked, val: val ? val.value : null };
    });
    try { localStorage.setItem(formKey(current, box), JSON.stringify(data)); } catch (e) { /* storage blocked */ }
  }
  function restoreForms(g) {
    article.querySelectorAll("[data-cmd-builder]").forEach(function (box) {
      var data = null;
      try { data = JSON.parse(localStorage.getItem(formKey(g, box)) || "null"); } catch (e) { /* storage blocked */ }
      if (!data) return;
      box.querySelectorAll("[data-opt]").forEach(function (row) {
        var d = data[row.getAttribute("data-opt")];
        if (!d) return;
        var on = row.querySelector("[data-opt-on]"), val = row.querySelector("[data-opt-val]");
        if (!on.disabled) on.checked = !!d.on;
        if (val && d.val !== null) val.value = d.val;
      });
      fillCommand(box);
    });
  }
  function quoteVal(v) { return /[\s"'$;&|<>]/.test(v) ? '"' + v.replace(/(["\\$`])/g, "\\$1") + '"' : v; }
  function fillCommand(box) {
    var lines = box.getAttribute("data-base").split("\n");
    var toks = lines[0].trim().split(/\s+/), opts = {}, order = [];
    box.querySelectorAll("[data-opt]").forEach(function (row) {
      var o = {
        flag: row.getAttribute("data-opt"), sw: row.hasAttribute("data-switch"),
        on: row.querySelector("[data-opt-on]").checked, input: row.querySelector("[data-opt-val]"),
        def: row.getAttribute("data-default")
      };
      o.val = o.input ? o.input.value.trim() : "";
      opts[o.flag] = o; order.push(o);
    });
    var html = [], used = {};
    function emit(o) {
      html.push(esc(o.flag));
      if (o.sw) return;
      html.push(o.val ? '<span class="cmd-fill">' + esc(quoteVal(o.val)) + "</span>" : esc(o.def));
    }
    for (var t = 0; t < toks.length; t++) {
      var o = Object.prototype.hasOwnProperty.call(opts, toks[t]) ? opts[toks[t]] : null;
      if (!o) { html.push(esc(toks[t])); continue; }
      used[o.flag] = true;
      if (!o.sw) t++;
      if (o.on) emit(o);
    }
    order.forEach(function (o) { if (!used[o.flag] && o.on) emit(o); });
    lines[0] = html.join(" ");
    box.querySelector(".code-block code").innerHTML = [lines[0]].concat(lines.slice(1).map(esc)).join("\n");
  }
  article.addEventListener("input", function (e) {
    var box = e.target.closest("[data-cmd-builder]");
    if (!box) return;
    var row = e.target.closest("[data-opt]"), on = row && row.querySelector("[data-opt-on]");
    if (e.target.hasAttribute("data-opt-val") && on && !on.disabled) {
      // Typing a value turns its option on; clearing one the guide did not start with turns it off.
      if (e.target.value.trim()) on.checked = true;
      else if (!row.hasAttribute("data-in-base")) on.checked = false;
    }
    fillCommand(box);
    saveForm(box);
  });
  article.addEventListener("change", function (e) {
    var box = e.target.closest("[data-cmd-builder]");
    if (box) { fillCommand(box); saveForm(box); }
  });

  article.addEventListener("click", function (e) {
    var reset = e.target.closest("[data-cmd-reset]");
    if (reset) {
      var rb = reset.closest("[data-cmd-builder]");
      rb.querySelectorAll("[data-opt]").forEach(function (row) {
        var on = row.querySelector("[data-opt-on]"), val = row.querySelector("[data-opt-val]");
        if (val) val.value = val.defaultValue;
        on.checked = on.defaultChecked;
      });
      fillCommand(rb);
      try { localStorage.removeItem(formKey(current, rb)); } catch (err) { /* storage blocked */ }
      return;
    }
    var btn = e.target.closest("[data-copy]");
    if (!btn) return;
    var code = btn.closest(".code-block").querySelector("code").textContent;
    var done = function () { btn.textContent = "Copied"; setTimeout(function () { btn.textContent = "Copy"; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(code).then(done, function () { btn.textContent = "Select and copy"; });
  });

  // Click a group title, or the open guide's name, once to fold it and again to unfold.
  function toggleGroup(el) {
    var label = el.getAttribute("data-group");
    collapsedGroups[label] = !collapsedGroups[label];
    el.classList.toggle("is-collapsed", collapsedGroups[label]);
    el.setAttribute("aria-expanded", collapsedGroups[label] ? "false" : "true");
  }
  nav.addEventListener("click", function (e) {
    var grp = e.target.closest("[data-group]");
    if (grp) { toggleGroup(grp); return; }
    var link = e.target.closest("a.is-active");
    if (link && link.parentNode.querySelector(".nav-toc")) {
      e.preventDefault();
      tocFolded = !tocFolded;
      link.parentNode.classList.toggle("toc-collapsed", tocFolded);
    }
  });
  nav.addEventListener("keydown", function (e) {
    var grp = e.target.closest("[data-group]");
    if (grp && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggleGroup(grp); }
  });

  if (menuButton) {
    menuButton.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  window.addEventListener("hashchange", route);
  route();
})();
