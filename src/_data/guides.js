// Fault guides: one page per MacBook fault, at /<slug>/.
// Each guide gives the fix-it-yourself checks first (Google rewards these for fault searches),
// then the board fault and our repair. Checks are Apple's own, linked as the source.
// Titles and H1s follow the manual Google checks of 22 Dec 2026. Prices are "from" prices approved by Dom.
// Text is written for a grade 6 reading level: short sentences, plain words.

const CHECK = ["Hands-on check", "$150, free if you go ahead"];
const BOARD = ["MacBook logic board repair, one fault", "From $249"];
const job = (slug, label) => ({ slug, label });
const J = {
  dead: job("macbook-pro-m1-2020-no-power-pmic-repair", "MacBook Pro 13\" M1: completely dead, power chip replaced for $490, data kept"),
  rain: job("macbook-air-m1-2020-water-damage-data-recovery", "MacBook Air M1: dead after rain, files saved in 2 days for $450"),
  charge: job("macbook-pro-16-2021-m1-max-no-charge-thunderbolt-repair", "MacBook Pro 16\" M1 Max: would not charge on any port, fixed for $550"),
  usbc: job("macbook-pro-16-2019-liquid-damage-usb-c-repair", "MacBook Pro 16\" 2019: water killed the USB-C ports, fixed for $580"),
  dark: job("macbook-pro-14-2021-display-cable-flexgate", "MacBook Pro 14\" 2021: dark screen fixed on the board for $350"),
  t2: job("macbook-pro-13-2019-t2-chip-bridgeos-failure", "MacBook Pro 13\" 2019: stuck after an update, fixed for $350, files saved")
};
const FILES = "On 2018 and newer Macs, and on M1 and newer, the storage is locked to the original board. A new board erases your files. A repaired board keeps them.";

const guides = [
  {
    slug: "macbook-not-turning-on",
    name: "MacBook not turning on",
    price: 249,
    title: "MacBook Not Turning On: Fixes to Try First, Then Repair Cost",
    description: "MacBook not turning on? Try Apple's five checks in order. If it is still dead, the logic board can usually be repaired from $249, with your files kept.",
    h1: "MacBook Won't Turn On? Fixes to Try in Order",
    tldr: [
      "<strong>A MacBook not turning on is often fixed by one of five checks.</strong> Try them in the order below before you pay anyone.",
      "If it still won't turn on, the usual cause is one failed part on the logic board, most often a power chip.",
      "We repair that part <strong>from $249</strong>. Real job: a completely dead MacBook Pro 13\" M1 fixed for <strong>$490</strong>, data kept.",
      "After a spill, do not keep trying to turn it on or charge it."
    ],
    checksTitle: "Fixes to try first, in order",
    checksLead: "These are Apple's own checks for a Mac that does not turn on. They cost nothing and take a few minutes.",
    steps: [
      ["Check the power", "Make sure the charger cable is not damaged and is pushed in at both ends. Try another power point, and another charger or cable if you can borrow one."],
      ["Hold the power button", "Hold the power button for about 10 seconds. On a MacBook with Touch ID, the power button is the Touch ID button. Then press it once as normal."],
      ["Unplug everything", "Unplug drives, hubs, printers and phones. Then hold the power button again as in step 2."],
      ["Look at the screen", "If you see a symbol or a flashing question mark, the Mac is turning on and the fault is with starting up. If the screen stays black but the Mac seems to be running, see our <a href=\"/macbook-black-screen/\">black screen guide</a>."],
      ["Reset the SMC on an Intel MacBook", "Apple says this applies to Intel Macs only. Apple silicon Macs (M1 and newer) do not need it. Apple's page has the key presses for your model."]
    ],
    source: "Source: <a href=\"https://support.apple.com/en-au/102623\" rel=\"nofollow noopener\">Apple Support, If your Mac doesn't turn on</a>, read on 22 December 2026.",
    tells: [
      ["Nothing at all. No light, no sound, no fan", "The charger, or a power fault on the logic board", "Try another charger. If it is still dead, it needs a hands-on check."],
      ["It died after a spill", "Corrosion on the board", "Do not charge it or turn it on. Bring it in or post it as soon as you can. See <a href=\"/product/macbook-water-damage-repair/\">water damage repair</a>."],
      ["It turns on but the screen is black", "The backlight, the screen or its cable", "See the <a href=\"/macbook-black-screen/\">black screen guide</a>."],
      ["It starts, then stops at the Apple logo", "macOS, the storage or the firmware", "See the <a href=\"/macbook-stuck-on-apple-logo/\">Apple logo guide</a>."],
      ["It only runs while plugged in", "The battery or the charging circuit", "See the <a href=\"/macbook-not-charging/\">not charging guide</a>."]
    ],
    boardTitle: "When it is the logic board",
    board: [
      "<strong>When the checks do nothing, the fault is usually one failed part on the logic board.</strong> On a completely dead MacBook the usual part is the power management chip, or a short on a power rail.",
      "We take power readings to find the part, then replace it under the microscope. Apple replaces the whole board. " + FILES
    ],
    cases: [J.dead, J.rain],
    stop: [
      "You have tried the checks above and it is still dead.",
      "It got wet, even a little.",
      "It smells burnt or got very hot before it died.",
      "The files on it matter to you. Tell us, and saving them comes first."
    ],
    priceRows: [CHECK, BOARD, ["Ultrasonic clean after a spill", "From $150"], ["Data off a dead board", "From $299"], ["Real job: MacBook Pro 13\" M1, completely dead", "$490"]],
    faqs: [
      ["How do you fix a MacBook that won't turn on?", "Check the charger and cable, hold the power button for about 10 seconds, unplug everything and try again. On an Intel MacBook, reset the SMC. If it is still dead, the logic board needs a hands-on check."],
      ["Why is my MacBook not turning on even when plugged in?", "Either no power is reaching it, so try another charger and cable, or a part on the logic board has failed. A power chip is the usual one."],
      ["How do I force start my MacBook?", "Hold the power button for about 10 seconds, let go, then press it once. On a MacBook with Touch ID, hold the Touch ID button."],
      ["How much does it cost to fix a MacBook that won't turn on?", "Logic board repair is from $249 at our workshop. A completely dead MacBook Pro 13\" M1 cost its owner $490. The hands-on check is $150 and it is free if you go ahead."],
      ["Will I lose my files if my MacBook is dead?", "Not with a board repair. " + FILES]
    ]
  },
  {
    slug: "macbook-not-charging",
    name: "MacBook not charging",
    price: 129,
    title: "MacBook Not Charging When Plugged In: Fixes and Causes",
    description: "MacBook not charging when plugged in? Work through Apple's checks. If it still won't charge, the cause is the port, the battery or a chip on the board.",
    h1: "MacBook Not Charging When Plugged In: What to Check",
    tldr: [
      "<strong>A MacBook not charging when plugged in is not always a fault.</strong> macOS pauses charging on purpose, and a weak charger can run the Mac without charging it.",
      "Work through the checks below first.",
      "If it still won't charge, the cause is the charging port, the battery, or a charging chip on the logic board.",
      "Port repair is <strong>from $129</strong>, a battery is <strong>from $129</strong>, and a board repair is <strong>from $249</strong>."
    ],
    checksTitle: "Checks to try first, in order",
    checksLead: "These come from Apple's two pages on a Mac battery that will not charge.",
    steps: [
      ["Read the battery menu", "Click the battery icon. If it says Not Charging, charging may be paused to protect the battery. Apple says it can drop to 93 per cent or lower before it starts again."],
      ["Check the charger is strong enough", "A low-wattage charger can run the Mac but not charge it. So can heavy work like video editing or games. Use the charger that came with the Mac."],
      ["Look at the cable, charger and port", "Check all three for damage or dirt. Try another cable, another charger and another power point."],
      ["Unplug it for a minute", "Unplug the charger from the wall for 60 seconds, then plug it back in. Apple says this rules out noise on the power line."],
      ["Restart and update", "Restart the Mac and install any macOS update. On an Intel MacBook, Apple also lists an SMC reset."],
      ["Check the battery's condition", "In System Settings, open Battery and look at Battery Health. If it says Service Recommended, the battery is worn."]
    ],
    source: "Sources: Apple Support, <a href=\"https://support.apple.com/en-au/guide/mac-help/mh29198/mac\" rel=\"nofollow noopener\">If your Mac battery won't charge</a> and <a href=\"https://support.apple.com/en-au/guide/mac-help/mh20876/mac\" rel=\"nofollow noopener\">If your Mac battery status is Not Charging</a>, read on 22 December 2026.",
    tells: [
      ["Says Not Charging at 80 to 93 per cent", "Charging paused on purpose", "Nothing is wrong. It starts again by itself."],
      ["Charges with one charger but not another", "The charger or cable", "Replace the charger or cable."],
      ["One USB-C port charges, another does not", "The port, or its controller chip on the board", "<a href=\"/product/macbook-charging-port-repair/\">Charging port repair</a>, or a board repair."],
      ["Battery Health says Service Recommended", "A worn battery", "<a href=\"/product/macbook-battery-replacement/\">Battery replacement</a>."],
      ["Will not charge on any port, with a good charger", "A charging chip or controller on the logic board", "<a href=\"/product/macbook-logic-board-repair/\">Logic board repair</a>."],
      ["Stopped charging after a spill", "Corrosion on the board or port", "Stop charging it. See <a href=\"/product/macbook-water-damage-repair/\">water damage repair</a>."]
    ],
    boardTitle: "When it is a chip on the logic board",
    board: [
      "<strong>If a good charger does nothing on any port, the fault is usually on the logic board, not in the battery.</strong> The usual parts are the charging chip, or a USB-C or Thunderbolt controller.",
      "A new battery will not fix that. We test the charging circuit, find the failed chip and replace it under the microscope."
    ],
    cases: [J.charge, J.usbc],
    stop: [
      "It will not charge on any port with a charger you know is good.",
      "The charger or port gets hot, or you smell burning.",
      "It stopped charging after a spill.",
      "The battery is swollen: the case is bulging or the trackpad will not click. Stop using it."
    ],
    priceRows: [CHECK, ["Charging port repair", "From $129"], ["Battery replacement", "From $129"], BOARD, ["Real job: MacBook Pro 16\" M1 Max, would not charge on any port", "$550"]],
    faqs: [
      ["Why is my Mac not charging but plugged in?", "Often charging is paused on purpose to protect the battery, or the charger is too weak for what the Mac is doing. If neither is true, the cause is the cable, the port, the battery or a chip on the logic board."],
      ["How do I force my MacBook battery to charge?", "You cannot force it. Unplug the charger for 60 seconds, plug it back in, restart the Mac, and try another charger and cable. If it still won't charge, a part has failed."],
      ["What are the signs of a dead MacBook battery?", "Battery Health says Service Recommended, the Mac dies the moment it is unplugged, or the case is bulging. A bulging battery should not be used."],
      ["How much does it cost to fix a MacBook that won't charge?", "Charging port repair is from $129, a battery is from $129, and a logic board repair is from $249. The hands-on check is $150 and it is free if you go ahead."],
      ["Can a charging fault be on the logic board?", "Yes. It may be a charging issue at component level: one small chip in the charging circuit has failed. A MacBook Pro 16\" M1 Max that would not charge on any port was fixed this way for $550."]
    ]
  },
  {
    slug: "macbook-black-screen",
    name: "MacBook black screen",
    price: 149,
    title: "MacBook Black Screen of Death: Causes and Fixes in Order",
    description: "MacBook black screen but it turns on? Try the fixes in order, then the torch test. A backlight fault on the board is repaired from $249.",
    h1: "MacBook Turns On but the Screen Is Black: Fixes in Order",
    tldr: [
      "<strong>A MacBook black screen is not always a dead screen.</strong> The Mac may be running with the backlight off, or stuck before macOS loads.",
      "Try the fixes below in order, then the torch test.",
      "A faint picture under a torch means the backlight has failed. That is a fuse or chip on the logic board, repaired <strong>from $249</strong>.",
      "A cracked or dead screen is a screen repair, <strong>from $149</strong>."
    ],
    checksTitle: "Fixes to try first, in order",
    checksLead: "The first four are Apple's steps for a Mac that starts up to a blank screen. The fifth is a quick test for the backlight.",
    steps: [
      ["Force a restart", "Hold the power button for up to 10 seconds until the Mac turns off, then turn it on again. On a MacBook with Touch ID, hold the Touch ID button."],
      ["Turn the brightness up and unplug accessories", "Press the brightness key a few times. Unplug drives, hubs and screens, then restart."],
      ["Start up from macOS Recovery", "If the screen is still blank, start the Mac in macOS Recovery. If Recovery shows a picture, the screen works and the fault is with macOS or the startup disk."],
      ["Repair the disk, then reinstall macOS", "In Recovery, run Disk Utility on the startup disk and restart. If it is still blank, reinstall macOS from Recovery."],
      ["Do the torch test", "In a dark room, shine a torch at the screen at an angle. If you can make out a faint picture, the screen is working and the backlight is not."]
    ],
    source: "Sources: <a href=\"https://support.apple.com/en-au/102575\" rel=\"nofollow noopener\">Apple Support, If your Mac starts up to a blank screen</a> and <a href=\"https://www.ifixit.com/Troubleshooting/Mac_Laptop/MacBook+Black+Screen/478598\" rel=\"nofollow noopener\">iFixit, MacBook Black Screen</a> (torch test), read on 22 December 2026.",
    tells: [
      ["Faint picture under a torch", "Backlight fuse or chip on the logic board", "<a href=\"/product/macbook-logic-board-repair/\">Logic board repair</a>."],
      ["Picture on an external screen, none on the Mac", "The built-in screen, its cable or the backlight", "<a href=\"/product/macbook-screen-repair/\">Screen repair</a>, or a board repair if the torch test shows a picture."],
      ["Black after a knock or a crack", "The screen", "<a href=\"/product/macbook-screen-repair/\">Screen repair</a>."],
      ["Black after a spill", "Corrosion in the backlight circuit", "<a href=\"/product/macbook-water-damage-repair/\">Water damage repair</a>."],
      ["Recovery will not start either", "Firmware. Apple says Apple silicon and T2 Macs may need a revive or restore", "T2 or DFU revive."],
      ["No sound, no light, nothing", "The Mac is not turning on", "See the <a href=\"/macbook-not-turning-on/\">not turning on guide</a>."]
    ],
    boardTitle: "When it is the backlight on the logic board",
    board: [
      "<strong>A dark screen with a faint picture is a backlight fault, and the backlight is driven from the logic board.</strong> The usual parts are the backlight fuse or the backlight chip.",
      "We replace that part under the microscope. The screen itself is not replaced."
    ],
    cases: [J.dark],
    stop: [
      "The torch test shows a faint picture.",
      "Recovery will not start.",
      "It went black after a spill or a knock.",
      "You have reinstalled macOS and the screen is still black."
    ],
    priceRows: [CHECK, ["Screen repair", "From $149"], ["T2 or DFU revive or restore", "From $150"], ["MacBook logic board repair, backlight fault", "From $249"], ["Real job: MacBook Pro 14\" 2021, dark screen fixed on the board", "$350"]],
    faqs: [
      ["How do you fix a black screen on a MacBook?", "Hold the power button for up to 10 seconds and turn it on again, turn the brightness up, unplug accessories, then try macOS Recovery. If the screen stays black, do the torch test to check the backlight."],
      ["What causes the Mac black screen of death?", "Stuck software, a firmware fault, a failed backlight, a faulty display cable, a dead screen or liquid damage. The torch test and an external screen tell you which group it is in."],
      ["My Mac turns on but the screen is black. What is going on?", "The Mac is running but nothing is lighting the screen, or it is stuck before macOS loads. Shine a torch at the screen. A faint picture means the backlight has failed."],
      ["How much does it cost to fix a MacBook black screen?", "A backlight fault on the board is from $249, and one MacBook Pro 14\" 2021 was fixed for $350. A screen repair is from $149. The hands-on check is $150 and it is free if you go ahead."]
    ]
  },
  {
    slug: "macbook-stuck-on-apple-logo",
    name: "MacBook stuck on Apple logo",
    price: 150,
    title: "MacBook Stuck on Apple Logo or Progress Bar: How to Fix It",
    description: "MacBook stuck on the Apple logo or progress bar? Follow Apple's steps in order. If it still won't start, a T2 or DFU revive is from $150 at our workshop.",
    h1: "MacBook Stuck on the Apple Logo or Progress Bar",
    tldr: [
      "<strong>A MacBook stuck on the Apple logo or progress bar often starts after a forced restart.</strong> Try the steps below in order.",
      "If it is in the middle of a macOS update, wait. Apple says updates can take much longer than a normal start.",
      "If Recovery will not start either, the firmware may need a revive. That is <strong>from $150</strong> at our workshop.",
      "Real job: a MacBook Pro 13\" 2019 stuck after an update, fixed for <strong>$350</strong>, files saved."
    ],
    checksTitle: "How to fix it, in order",
    checksLead: "These are Apple's steps for a Mac that starts up to an Apple logo or progress bar.",
    steps: [
      ["Wait, if it is updating", "A macOS update can sit on the progress bar for a long time. Leave it plugged in."],
      ["Force a restart", "Hold the power button for up to 10 seconds until the Mac turns off. On a MacBook with Touch ID, hold the Touch ID button. Turn it on again."],
      ["Unplug accessories and try again", "Turn it off, unplug drives, hubs and printers, then turn it on."],
      ["Repair the startup disk in macOS Recovery", "Start up from macOS Recovery and run Disk Utility on the startup disk. Restart."],
      ["Reinstall macOS from Recovery", "If it is still stuck, reinstall macOS from Recovery. A reinstall keeps your files, but back up first if you can."]
    ],
    source: "Sources: Apple Support, <a href=\"https://support.apple.com/en-au/102535\" rel=\"nofollow noopener\">If your Mac starts up to an Apple logo or progress bar</a> and <a href=\"https://support.apple.com/en-au/102575\" rel=\"nofollow noopener\">If your Mac starts up to a blank screen</a> (firmware revive), read on 22 December 2026.",
    tells: [
      ["Progress bar moves slowly during an update", "The update is still running", "Wait."],
      ["Starts after you unplug a drive or hub", "The accessory", "Leave it unplugged and test it on another computer."],
      ["Disk Utility finds errors it cannot repair", "The startup disk", "<a href=\"/product/macbook-data-recovery/\">Data recovery</a> first, then a reinstall."],
      ["Stuck again after a reinstall", "Firmware, storage or the logic board", "Hands-on check."],
      ["Recovery will not start", "Firmware on a T2 or Apple silicon Mac", "T2 or DFU revive."],
      ["Stuck since a failed update on a 2018 to 2020 Intel MacBook", "T2 chip firmware", "T2 revive. See the real job below."]
    ],
    boardTitle: "When it is the firmware or the logic board",
    board: [
      "<strong>If Recovery will not start, the fault is below macOS.</strong> Apple says Macs with Apple silicon or a T2 chip may need their firmware revived or restored.",
      "We try a revive first. If the Mac is still stuck, the fault is in the storage or on the logic board, and it needs a hands-on check."
    ],
    cases: [J.t2],
    stop: [
      "Recovery will not start.",
      "It is stuck again straight after a reinstall.",
      "Disk Utility reports errors it cannot repair, and the files are not backed up.",
      "It got stuck after a spill or a drop."
    ],
    priceRows: [CHECK, ["T2 or DFU revive or restore", "From $150"], ["macOS reinstall and setup", "From $150"], ["Data recovery", "From $199"], BOARD, ["Real job: MacBook Pro 13\" 2019, stuck after an update", "$350"]],
    faqs: [
      ["How do I fix a MacBook stuck on the Apple logo?", "Hold the power button for up to 10 seconds, turn it on again, unplug accessories, then use macOS Recovery to repair the disk and reinstall macOS. If Recovery will not start, the firmware needs a revive."],
      ["How long should a Mac stay on the Apple logo?", "A normal start takes moments. During a macOS update, Apple says it can take much longer, so leave it plugged in before you force a restart."],
      ["Why is my MacBook stuck on the Apple logo after an update?", "The update did not finish, or the firmware was damaged while it ran. On 2018 to 2020 Intel MacBooks that is the T2 chip. We fixed one MacBook Pro 13\" 2019 this way for $350 and saved the files."],
      ["How much does it cost to fix a MacBook stuck on the Apple logo?", "A T2 or DFU revive is from $150, and a macOS reinstall is from $150. A logic board repair is from $249. The hands-on check is $150 and it is free if you go ahead."]
    ]
  },
  {
    slug: "macbook-keeps-restarting",
    name: "MacBook keeps restarting",
    price: 249,
    title: "MacBook Keeps Restarting by Itself: Causes and How to Fix It",
    description: "MacBook keeps restarting by itself? Follow Apple's steps in order. If it still restarts, a hardware fault on the logic board is repaired from $249.",
    h1: "MacBook Keeps Restarting? How to Get Out of a Restart Loop",
    tldr: [
      "<strong>A MacBook that keeps restarting usually has a software or accessory cause.</strong> Apple says most restarts come from software on the Mac or a device plugged into it.",
      "Follow the steps below in order.",
      "If it still restarts with nothing plugged in and a fresh macOS, the cause is hardware.",
      "Real job: a MacBook Pro 15\" 2019 with random restarts, fixed at chip level for <strong>$550</strong>."
    ],
    checksTitle: "How to fix it, in order",
    checksLead: "These are Apple's steps for a Mac that restarted because of a problem, with the quick ones first.",
    steps: [
      ["Install the updates", "Install every macOS and app update that is waiting."],
      ["Remove the app macOS blames", "If the message after the restart names an app, move it to the Bin. Check with its maker for an update."],
      ["Start in safe mode", "Start the Mac in safe mode. If it stops restarting there, the cause is software that loads at startup."],
      ["Unplug everything", "Shut down and unplug every accessory. Use the Mac as normal. If the restarts stop, plug things back in one at a time to find the one at fault."],
      ["Reinstall macOS", "If it still restarts, reinstall macOS from Recovery. Back up first if you can."],
      ["Run Apple Diagnostics", "With everything unplugged, run Apple Diagnostics and write down any code it shows."]
    ],
    source: "Source: <a href=\"https://support.apple.com/en-au/102382\" rel=\"nofollow noopener\">Apple Support, If your Mac restarted because of a problem</a>, read on 22 December 2026.",
    tells: [
      ["A message names an app after the restart", "That app", "Remove it or update it."],
      ["It stops restarting in safe mode", "Software that loads at startup", "Remove login items and extensions one at a time."],
      ["It stops when everything is unplugged", "An accessory, hub or drive", "Replace the one at fault."],
      ["It runs hot with loud fans before it restarts", "Heat", "<a href=\"/product/macbook-fan-cleaning/\">Overheating and fan clean</a>."],
      ["It restarts with nothing plugged in, after a fresh macOS", "Hardware, often a part on the logic board", "<a href=\"/product/macbook-logic-board-repair/\">Logic board repair</a>."],
      ["It started after a spill", "Corrosion on the board", "<a href=\"/product/macbook-water-damage-repair/\">Water damage repair</a>."]
    ],
    boardTitle: "When it is the logic board",
    board: [
      "<strong>If the Mac still restarts with nothing plugged in and a fresh copy of macOS, the cause is hardware.</strong> In the job below it was a graphics power fault on the logic board.",
      "We find the failed part and replace it under the microscope. Apple replaces the whole board. " + FILES
    ],
    cases: [job("macbook-pro-15-2019-kernel-panic-gpu-repair", "MacBook Pro 15\" 2019: random restarts fixed at chip level for $550")],
    stop: [
      "It restarts with nothing plugged in, after you have reinstalled macOS.",
      "Apple Diagnostics shows a code.",
      "It started after a spill or a drop.",
      "It restarts so often that you cannot back up. Tell us, and saving the files comes first."
    ],
    priceRows: [CHECK, ["Overheating and fan clean", "From $119"], ["macOS reinstall and setup", "From $150"], BOARD, ["Real job: MacBook Pro 15\" 2019, random restarts", "$550"]],
    faqs: [
      ["How do I get my Mac out of the restart loop?", "Hold the power button until it turns off, unplug every accessory and start it in safe mode. If it stays up, update macOS and remove the app or accessory at fault. If it still loops, reinstall macOS from Recovery."],
      ["Why does my Mac keep restarting by itself?", "Apple says most restarts come from software on the Mac or a device plugged into it. If it happens with nothing plugged in and a fresh macOS, a hardware part has failed."],
      ["Why is my MacBook turning on and off repeatedly?", "If it never reaches the desktop, it is a start-up fault: see our <a href=\"/macbook-stuck-on-apple-logo/\">Apple logo guide</a>. If it reaches the desktop and then restarts, follow the steps on this page."],
      ["How much does it cost to fix a MacBook that keeps restarting?", "A macOS reinstall is from $150 and a fan clean is from $119. A logic board repair is from $249, and one MacBook Pro 15\" 2019 was fixed for $550. The hands-on check is $150 and it is free if you go ahead."]
    ]
  },
  {
    slug: "imac-not-turning-on",
    name: "iMac not turning on",
    eyebrow: "iMac fault guide · Hills Mac Repair",
    noPost: true,
    price: 449,
    title: "iMac Won't Turn On: Fixes to Try First, Then Likely Causes",
    description: "iMac not turning on? Try the power checks in order. If it is still dead, the cause is the power supply or the logic board. Board repair is from $449.",
    h1: "iMac Not Turning On? Fixes to Try in Order",
    tldr: [
      "<strong>An iMac that won't turn on often has a power problem you can check yourself.</strong> Try the steps below in order.",
      "If it is still dead, the cause is usually the power supply or the logic board. They are different repairs, so it is checked before anything is quoted.",
      "Real jobs: an iMac 24\" M1 with power cuts was the power supply, not the board. An iMac 21.5\" 2017 graphics fault was fixed on the board for <strong>$450</strong>.",
      "iMac and Mac mini logic board repair is <strong>from $449</strong>."
    ],
    checksTitle: "Fixes to try first, in order",
    checksLead: "These are Apple's own checks for a Mac that does not turn on.",
    steps: [
      ["Check the power cable", "Make sure the cable is not damaged and is pushed firmly into the back of the iMac and into a power point that works. Try another power point."],
      ["Hold the power button", "Hold the power button on the back for about 10 seconds, let go, then press it once."],
      ["Unplug accessories", "Unplug everything except the keyboard and mouse, then try step 2 again."],
      ["Look and listen", "If you hear the fan or a chime but the screen stays black, the iMac is turning on. The fault is with the picture, not the power."],
      ["Reset the SMC on an Intel iMac", "Apple says this applies to Intel Macs only. Apple silicon iMacs do not need it. Apple's page has the steps for your model."]
    ],
    source: "Source: <a href=\"https://support.apple.com/en-au/102623\" rel=\"nofollow noopener\">Apple Support, If your Mac doesn't turn on</a>, read on 22 December 2026.",
    tells: [
      ["Nothing at all. No fan, no chime, no light", "The power cable, the power supply or the logic board", "It needs a hands-on check."],
      ["It cuts out, or turns off by itself", "Often the power supply", "See the <a href=\"/repair-case-studies/imac-24-m1-2021-power-supply-failure/\">iMac 24\" M1 job</a>."],
      ["Fan or chime, but a black screen", "The backlight or the screen", "See the <a href=\"/repair-case-studies/imac-27-2015-backlight-failure-repair/\">iMac 27\" 2015 job</a>."],
      ["Lines or blocks, then it freezes", "A graphics fault on the board", "<a href=\"/product/imac-mac-mini-logic-board-repair/\">iMac logic board repair</a>."],
      ["It died after a power cut or a spill", "The power supply or the board", "Leave it unplugged and ring us."]
    ],
    boardTitle: "Power supply or logic board?",
    board: [
      "<strong>A dead iMac is not always a dead logic board.</strong> The power supply is a separate part, and it fails too. We check it first, so you don't pay for a board repair you don't need.",
      "If the fault is on the board, we find the failed part and replace it under the microscope."
    ],
    cases: [job("imac-24-m1-2021-power-supply-failure", "iMac 24\" M1: power cuts traced to the power supply, not the board"), job("imac-21-2017-gpu-failure-logic-board-repair", "iMac 21.5\" 2017: graphics fault fixed on the board for $450")],
    stop: [
      "There is no fan, no chime and no light after the checks.",
      "It cuts out by itself.",
      "It died after a power cut or a spill.",
      "The files on it matter to you. Tell us, and saving them comes first."
    ],
    priceRows: [CHECK, ["iMac or Mac mini logic board repair", "From $449"], ["Real job: iMac 21.5\" 2017, graphics fault on the board", "$450"]],
    faqs: [
      ["How do you fix an iMac that won't turn on?", "Check the power cable and power point, hold the power button for about 10 seconds, and unplug every accessory. On an Intel iMac, reset the SMC. If it is still dead, the power supply or the logic board needs a hands-on check."],
      ["How do I force my iMac to start?", "Hold the power button on the back for about 10 seconds, let go, then press it once."],
      ["Is it the power supply or the logic board?", "It can be either. We check the power supply first. One iMac 24\" M1 that kept cutting out had a failed power supply, not a board fault."],
      ["How much does it cost to fix an iMac that won't turn on?", "iMac logic board repair is from $449. A power supply fault is quoted after the check. The hands-on check is $150 and it is free if you go ahead."]
    ]
  }
];

export default guides;
