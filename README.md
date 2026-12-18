---
marp: true
theme: training
lang: ja
size: 16:9
paginate: true
transition: fade 0.3s
title: Rethinking trust on the Web / Webの「信頼」を問い直す
description: Passkeys, digital identity, and the future of digital trust / パスキー、デジタルID、デジタルトラストの未来
---

<!-- _class: cover seq -->
<!-- _paginate: false -->
<!-- _backgroundImage: url('assets/avatar-wave.jxl') -->
<!-- _backgroundSize: 210px -->
<!-- _backgroundPosition: right 70px bottom 30px -->
<!-- _backgroundRepeat: no-repeat -->
<!-- _footer: "![h:24](assets/cc-by.svg) © 2026 Kohei Watanabe [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)" -->

![WebDINO Japan](assets/webdino-logo-horizontal.svg)

## Part 1: ideas and awareness

# <a id="en"></a>Rethinking trust on the Web

Passkeys, digital identity, and the future of digital trust

> January 25, 2027 · [日本語版](#ja)

![w:140 QR code for these slides](assets/qr-slides.webp)

[kou029w.github.io/intro-to-web-trust](https://kou029w.github.io/intro-to-web-trust/)

---

<!-- _class: seq -->
<!-- _backgroundImage: url('https://kou029w.github.io/me.webp') -->
<!-- _backgroundSize: 240px -->
<!-- _backgroundPosition: right 70px center -->
<!-- _backgroundRepeat: no-repeat -->

# Speaker

Kohei Watanabe
[kou029w.github.io](https://kou029w.github.io/)

Engineer, WebDINO Japan

- Research and development of Web technology
- Training for developers

---

<!-- _class: cols seq -->
<!-- _footer: "[WebDINO Japan - www.webdino.org](https://www.webdino.org/)" -->

<style scoped>
section.cols { grid-template-columns: repeat(3, 1fr); column-gap: 40px; }
section.cols > p:nth-of-type(n+2) { grid-row: 3; font-size: 24px; }
section.cols > p:nth-of-type(2) { grid-column: 1; }
section.cols > p:nth-of-type(3) { grid-column: 2; }
section.cols > p:nth-of-type(4) { grid-column: 3; }
</style>

# ![h:72 WebDINO Japan](assets/webdino-logo-horizontal.svg)

A non-profit built around the Web and openness. Formerly Mozilla Japan

[![Web×IoT Makers Challenge PLUS](assets/webdino-webiotmakers.webp)](https://webiotmakers.github.io/)
An event for learning IoT
with open source and Web standards
[webiotmakers.github.io](https://webiotmakers.github.io/)

[![Originator Profile](assets/webdino-op.webp)](https://originator-profile.org/)
Research on letting people
check who published a page
[originator-profile.org](https://originator-profile.org/)

[![Chat screen of Puda suggesting a travel plan](assets/webdino-puda.webp)](https://github.com/webdino/puda-palafito)
Research on choosing how much
personal data to give an AI
[webdino/puda-palafito](https://github.com/webdino/puda-palafito)

---

<!-- _class: seq -->

# Which site do you trust?

![w:960 Site A is apple.com and site B is аррӏө.com. Both use HTTPS and show the same sign-in form](assets/diagrams/en/two-sites.svg)

<!--
Show of hands: A, B, or can't tell.
Point out that both use HTTPS and look identical.
Ask two or three people why they chose. Hold back the answer.
Answer: A. B is a different domain made of five Cyrillic letters. Explained later.
The pages are mock-ups. B is a real domain, so participants must not visit it.
Check on the venue projector whether the bar on "ө" is visible.
-->

---

<!-- _class: part -->
<!-- _backgroundImage: url('assets/avatar-point-left.jxl') -->
<!-- _backgroundSize: 260px -->
<!-- _backgroundPosition: right 90px center -->
<!-- _backgroundRepeat: no-repeat -->

PART 1

# Ideas

## Trust, freedom, and standards

---

<!-- _class: seq late-note -->

# Does HTTPS mean the site is real?

![w:900 HTTPS prevents eavesdropping, detects tampering, and authenticates the domain name. It says nothing about the operator's honesty, whether the content is true, or what the server does with your data](assets/diagrams/en/https-scope.svg)

A fake site can get a certificate for its own domain, so HTTPS works there too

> The answer comes in the exercise. Source: Chromium Blog, An Update on the Lock Icon (May 2023)

<!--
HTTPS covers the channel and the domain name. It does not cover whether the other side is honest or the content is true.
Participants already know this. Keep it short.
The next exercise shows a fake domain that looks real and still gets HTTPS.
Ask: do awareness campaigns in your country still say "HTTPS means safe"?
-->

---

<!-- _class: compare late-note -->

# Safety, assurance, and trust differ

| Term          | Meaning                                 | Based on                           |
| ------------- | --------------------------------------- | ---------------------------------- |
| **Safety**    | No intolerable risk                     | Measurement, testing               |
| **Assurance** | Expecting betrayal would cost them      | Audits, penalties, incentives      |
| **Trust**     | Expecting good intent under uncertainty | What you know about the other side |

Technology can give safety. For trust it can only give _evidence_

> Safety: summary of ISO/IEC Guide 51:2014. Assurance and trust: summary of Toshio Yamagishi, The Structure of Trust (1998)

<!--
The Japanese word "anshin" is close to "peace of mind". Here we follow Yamagishi and use "assurance".
Ask: does your language have separate words for assurance and trust?
-->

---

<!-- _class: seq late-note -->

# Trust can't be bought

![w:1060 Assurance expects that betrayal would cost the other side. Trust is the expectation that is left after you remove their interests](assets/diagrams/en/assurance-trust.svg)

On the Web you deal with strangers all the time. That takes trust

> Based on the concepts in Toshio Yamagishi, The Structure of Trust (1998)

<!--
Yamagishi: an expectation rooted in the other side's self-interest is assurance. What remains is trust.
Audits and penalties can be bought. Trust has to be built by everyone.
-->

---

<!-- _class: compare punch -->

# Safe for whom?

| Technology       | Who it protects                | What also happens             |
| ---------------- | ------------------------------ | ----------------------------- |
| Encryption       | Citizens avoiding surveillance | Criminals can hide too        |
| Anonymity        | Whistleblowers, journalists    | Criminals are harder to trace |
| App store review | Users who make mistakes        | Fees, and power over rivals   |

Before calling it "safer", say who it protects

<!--
Source of the argument: Jxck, "The relativity of security, safety and trust on the Web" (April 2025). "Power over rivals" in the app store row is the speaker's addition.
The eavesdropper is not always a criminal. It can be a state.
For encryption, many cryptographers point out that a way in for the police alone can't be built safely. A way in for one party is a way in for others. (Mozilla makes the same point, December 2026.)
Government participants may sit on both sides: protecting and monitoring.
Ask: in your country, who do the measures "for safety" protect?
-->

---

<!-- _class: cover -->
<!-- _footer: "Photo: [Nick Webb](https://commons.wikimedia.org/wiki/File:This_is_for_Everyone.jpg), CC BY 2.0" -->

# "This is for everyone."

![bg left:44%](assets/photos/this-is-for-everyone.webp)

> Tim Berners-Lee, inventor of the Web, at the London 2012 Olympics opening ceremony

<!--
Publishing on the Web needs no permission. No company or country owns it. Links connect you to anyone.
That openness is where both the value and the danger come from.
-->

---

<!-- _class: seq -->

# Walled gardens and the open Web

![w:1060 A walled garden has one entrance and a gatekeeper who reviews and removes. The open Web needs no permission to publish, so attackers can join too](assets/diagrams/en/walled-garden.svg)

<!--
A walled garden is a closed space where a gatekeeper picks who and what gets in.
Smartphone app stores are the usual example.
Review doesn't catch every bad app.
-->

---

<!-- _class: compare -->
<!-- _footer: "Photo: [Acabashi](https://commons.wikimedia.org/wiki/File:%27Lion_Gate%27_to_the_Walled_Garden_of_Parham_House,_West_Sussex,_England.jpg), CC BY-SA 4.0" -->

# The value of the walled garden

![bg right:28%](assets/photos/walled-garden.webp)

|            | Walled garden                             | Open Web                                |
| ---------- | ----------------------------------------- | --------------------------------------- |
| You get    | Less harm through review and bulk removal | Publish and join without permission     |
| You pay    | Fees, and someone else decides what ships | Exposure to fraud and false information |
| Who checks | The gatekeeper                            | The user                                |

Gatekeepers carry heavy responsibility. Opening up matters, but someone has to take that role

<!--
Source: Jxck (April 2025).
Walled gardens have real benefits. They help users who make mistakes and companies that manage devices.
Whether the fee is a cost of safety or exploitation depends on where you stand.
The gatekeeper can be a company or a government.
-->

---

<!-- _class: compare late-note -->

# Japan has started opening up smartphones

| Side    | Content                                                                                            |
| ------- | -------------------------------------------------------------------------------------------------- |
| Freedom | Bans blocking other app stores and payment systems. Choice screens for browsers and search engines |
| Safety  | Allows measures needed for security, privacy, and protecting minors                                |
| Covers  | Apple, Google                                                                                      |

> Mobile Software Competition Act (Act No. 58 of 2024), fully in force since December 18, 2025. Enforced by the Japan Fair Trade Commission

<!--
A restriction is allowed only if it is needed for protection and no less restrictive way would work.
Examples for protecting minors in the JFTC guidelines:
- parental controls that, with parental consent, limit minors' payments, including alternative payment
- parental controls that limit minors' access to alternative app stores with harmful content
- requiring alternative app stores to use proper age ratings
- requiring alternative app stores to protect minors' data more strictly, for example no profiling-based targeted ads
Two have worked scenarios. Scenario 36 (alternative app stores) is justified only if the alternative store has no equivalent parental control. Scenario 77 (payments) is justified only if the app developer using alternative payment has none.
Similar law: the EU Digital Markets Act. Japan used the EU as a reference and adjusted it.
Ask: is there a similar debate in your country?
-->

---

<!-- _class: compare punch -->

# Standards still leave safety and freedom in tension

| Standard | You get                      | You pay                                     |
| -------- | ---------------------------- | ------------------------------------------- |
| HTTPS    | Encryption, tamper detection | Harder investigations and network debugging |
| Passkeys | Phishing resistance          | Dependence on devices and sync providers    |

A standard can put the costs up for public debate

<!--
"Standards make safety and freedom compatible" is not accurate.
Their value is that the costs can be argued about and checked in the open.
Bridge to the next slide: so who makes those rules?
-->

---

<!-- _class: compare late-note -->

# Who makes the rules of the Web?

| Rule maker       | Tool                  | Strength                             | Weakness             |
| ---------------- | --------------------- | ------------------------------------ | -------------------- |
| Governments      | Law                   | Enforcement, democratic legitimacy   | Stops at the border  |
| Companies        | Products, terms       | Speed                                | Own interests first  |
| Standards bodies | Consensus, open specs | Works across countries and companies | Slow, no enforcement |

> Standards bodies, for example: W3C (HTML, WebAuthn), IETF (HTTP, TLS)

<!--
The three work together. Laws cite standards, and companies implement them.
HTML is maintained by WHATWG in cooperation with W3C, if someone asks.
-->

---

<!-- _class: cover -->
<!-- _footer: "Photo: [Garrett A. Wollman](https://commons.wikimedia.org/wiki/File:David_D_Clark_in_office_%28cropped%29.jpg), CC BY 3.0" -->

# "We reject: kings, presidents and voting."

![bg left:34%](assets/photos/david-clark.webp)

> David Clark (1992). Source: RFC 7282, On Consensus and Humming in the IETF (2014)

<!--
The IETF decides by rough consensus after considering objections, not by majority vote.
The reason: counting heads buries a minority's technical concerns. It rejects voting, and keeps democracy.
Every objection gets considered. Not every objection wins.
The quote continues with believing in "rough consensus and running code".
-->

---

<!-- _class: seq late-note -->

# At W3C, anyone can comment on a spec

![w:1040 Members, universities, civil society, governments, invited experts, and staff take part. A spec moves from Working Draft to Candidate Recommendation to Recommendation, with public review, responses to comments, and implementation experience in between](assets/diagrams/en/w3c-process.svg)

> Simplified from the W3C Process Document (August 2025)

<!--
Participants who can't agree can file a Formal Objection.
Web Authentication (WebAuthn), the base of passkeys, went through this process.
Most specs and discussions are public. Government officials can take part in public review.
-->

---

<!-- _class: cover -->

# "Technology is neither good nor bad; nor is it neutral."

> Melvin Kranzberg (1986), the first of his six laws. Source: Technology and Culture 27(3)

<!--
Technology has effects and side effects only once people use it in society.
Example: DDT was first seen as a boon to humanity. As its use spread, it became a threat.
"Not neutral" means technologies carry value judgments. Readings of the law differ.
Passkey specs also embed choices about which safety to put first. The same question as the walled garden.
Ask: where in your work does this law apply?
-->

---

<!-- _class: compare punch -->

# Standards bodies try to be democratic

|          | Democratic parts                    | Limits                                    |
| -------- | ----------------------------------- | ----------------------------------------- |
| Joining  | Open discussion, invited experts    | Fees, travel, English, time zones         |
| Deciding | Consensus, objection process        | Favors groups that can keep showing up    |
| Shipping | Checked by multiple implementations | A few browser vendors have outsized power |

Join, and you help write the rules

<!--
Standards are an attempt at democracy, still unfinished. Avoid idealizing them.
You can often comment on public repositories without being a member.
Only three browser engines are widely used: Blink, WebKit and Gecko.
Few participants come from the Asia-Pacific region today.
-->

---

<!-- _class: compare late-note -->

# Quantum-safe takes more than one company

Firefox: post-quantum key exchange since 2024, on 52% of Firefox's secure connections

| Ask of governments           | What it means                                       |
| ---------------------------- | --------------------------------------------------- |
| Move faster                  | Lead by example. Help small orgs and open source    |
| Keep encryption strong       | Exceptional access becomes a door for attackers too |
| Protect independent scrutiny | Researchers must be free to find and report flaws   |
| Keep markets open            | Avoid depending on a few companies                  |

> Mozilla Blog, Building collective resilience: A policy agenda for the post-quantum transition (December 2026)

<!--
General background (not from the post): a large quantum computer could break today's public-key cryptography (RSA, elliptic curves). Traffic recorded now can be decrypted later, so key exchange moves first. NIST published ML-KEM as FIPS 203 in August 2024.
From the post: NIST began its open process in 2016, and Mozilla pushed for judging candidates by real-world performance. One of ML-KEM's co-designers works on Mozilla's cryptography team.
Why now: the post cites the NSA's advice to move to post-quantum cryptography immediately. Mozilla also says it remains confident in the cryptography Firefox uses today. Don't frame this as a panic.
The rest depends largely on websites and servers. The browser can't raise the number alone.
Certificates and signatures still need work.
"Keep encryption strong" ties straight into the closing discussion.
The authors work on policy at Mozilla. The post argues that an independent engine (Gecko) and root program let Mozilla test and ship security changes without relying on others. The speaker is formerly of Mozilla Japan.
Ask: does your public sector have a migration plan and a deadline?
If time is short, skip this slide.
-->

---

<!-- _class: part -->
<!-- _backgroundImage: url('assets/avatar-think.jxl') -->
<!-- _backgroundSize: 250px -->
<!-- _backgroundPosition: right 90px center -->
<!-- _backgroundRepeat: no-repeat -->

PART 2

# Awareness

## Moving the checking from people to machines

---

<!-- _class: compare late-note -->

# Login attacks are growing

![bg right:44% contain](assets/diagrams/en/vishing-growth.svg)

- Vishing (phone scams): attacks on Japanese corporate bank accounts surged from autumn 2024
- Deepfake: a fake video call led to a US$25.6 million transfer (Hong Kong, 2024)

> Sources: CrowdStrike (2025); Japan's police white paper (2026); Fortune (2024)

<!--
Vishing: voice phishing, a scam by phone.
CrowdStrike's 442% is growth in observed activity between two halves. It is not a count of breaches, and I have not found an independent check.
Arup: the employee first suspected phishing (Hong Kong police, reported February 2024). What removed the doubt was a video call with a faked CFO and colleagues. The employee made the transfers, and passkeys would not have stopped that.
A live face and voice are not proof of identity.
Ask: when a call asks for a payment or an access change, what does your team check?
-->

---

<!-- _class: compare late-note -->

# The tricks go after our eyes and ears

| Trick            | Channel    | Why it's hard to spot                       |
| ---------------- | ---------- | ------------------------------------------- |
| Deepfake         | Video call | Your boss's face and voice, synthesized     |
| Vishing          | Phone      | Callers pose as the help desk or a supplier |
| Quishing         | QR code    | You can't see the URL until you scan it     |
| Lookalike domain | Web        | It looks exactly like the real domain       |

Each one wins when a person judges by how real it looks

> Quishing rose 146% from January to March 2026, then fell (Microsoft). Vishing was the second most common way in during 2025 (Mandiant)

<!--
Vishing: voice phishing. Quishing: QR code phishing.
QR codes slip past email filters, and you scan them with a phone, outside the company's protected devices.
Vendor numbers come from their own customers, not the whole world.
Quishing: 7.6 million in January to 18.7 million in March 2026, in email Microsoft detected. March was the peak; Q3 2026 was down 67% from Q2.
How big a threat is says nothing about whether a given fix works. Ask which attack it stops, and at which step.
-->

---

<!-- _class: seq late-note -->

# The phone is a bigger way in than email

![w:1000 Initial infection vectors: exploits 32%, voice phishing 11%, prior compromise 10%, email phishing 6%](assets/diagrams/en/mtrends.svg)

Typical case: call the help desk and ask them to reset someone's MFA

> Source: Mandiant, M-Trends 2026. 2025, worldwide. Top entries only, so they don't add up to 100%

<!--
Voice phishing is second and beats email phishing.
The reset process becomes the way in. This leads to the recovery slide.
-->

---

<!-- _class: share seq -->

# Exercise: which one is the real official site?

Mock-up. Do not visit these domains

|                                   | Company | Domain name |
| --------------------------------- | ------- | ----------- |
| ![h:40](assets/brands/apple.svg)  | Apple   | аррӏе.com   |
| ![h:40](assets/brands/google.svg) | Google  | gооgle.com  |
| ![h:40](assets/brands/paypal.svg) | PayPal  | pаypal.com  |
| ![h:40](assets/brands/line.svg)   | LINE    | lіne.me     |

> Raise your hand for the one you think is real

<!--
Count the hands. Don't give the answer yet; the next slide shows it.
This list is a mock-up of a fake page. Participants must not visit these domains.
Logos: Simple Icons (CC0). Trademarks belong to their owners.
-->

---

<!-- _class: compare punch -->

# None of them is real

| Company | Shown as   | Punycode (actual form) | Swapped letters          |
| ------- | ---------- | ---------------------- | ------------------------ |
| Apple   | аррӏе.com  | xn--80ak6aa92e.com     | а, р, ӏ, е (Cyrillic)    |
| Google  | gооgle.com | xn--ggle-55da.com      | о (Cyrillic), used twice |
| PayPal  | pаypal.com | xn--pypal-4ve.com      | а (Cyrillic)             |
| LINE    | lіne.me    | xn--lne-jhd.me         | і (Cyrillic)             |

Looks can't tell them apart

<!--
Answer check. All four are fake domains made to look like the real ones.
Punycode is how the browser writes internationalised domain names. It starts with xn--.
Exact domain matching is a job for software, not for people.
-->

---

<!-- _class: seq late-note -->

# One swapped letter beats the check

![w:1000 The real apple.com uses Latin letters and the fake аррӏө.com uses Cyrillic letters. The code points differ but they look the same](assets/diagrams/en/homograph.svg)

Chrome shows lookalikes as code like `xn--80ak6aa92e.com`. One swapped letter slipped past that

> Source: Have I Been Squatted, Turning IDN edge cases into typosquats (October 2026)

<!--
IDN: internationalized domain name. The xn-- form is Punycode.
Chrome has shown аррӏе.com as Punycode since 2017. In the October 2026 research, Chrome 154 showed аррӏө.com as is.
Chrome shows Punycode when every letter is on its list of Cyrillic lookalikes of Latin letters.
"ө" (U+04E9) isn't on the list, so changing one letter passes the check. The site also has a valid certificate.
Chrome's behavior changes between versions. Check the latest version right before January 25.
IDNs let people use domain names in their own script. Fixes must not punish Cyrillic users.
-->

---

<!-- _class: seq punch -->

# MFA fails too if you type into the wrong site

![w:1060 The user types a password and OTP into the fake site. The attacker relays them to the real site before they expire and logs in](assets/diagrams/en/otp-relay.svg)

Passwords, SMS codes, and OTPs are all phishable

> MFA: multi-factor authentication. OTP: one-time password, from SMS or an authenticator app

<!--
The diagram is a hypothetical, not an actual attack using аррӏө.com. Classification: NIST SP 800-63B-4 (2025).
OTP: one-time password. SMS and authenticator apps share this weakness.
A 30-second window is plenty for an automated relay.
OTPs still help: they stop reuse of leaked passwords.
-->

---

<!-- _class: compare late-note -->

# Password managers

| Problem    | Done by hand             | Password manager           |
| ---------- | ------------------------ | -------------------------- |
| Strength   | Easy-to-remember strings | Long random strings        |
| Reuse      | Common                   | A different value per site |
| Fake sites | Spotted by eye           | **Matches the domain**     |

Checks the domain name

Issue: use is optional. Users can bypass it by copying the password and typing it in

> NIST SP 800-63B-4: verifiers SHALL allow the use of password managers and autofill

<!--
When autofill doesn't fire, that is the warning. Users read it as a bug and paste anyway.
Sites have a history of blocking paste and autofill.
NIST also forbids forced periodic password changes and composition rules.
NIST requires services to allow password managers. Nobody can require users to use one.
Ask: what do government sites in your country require?
-->

---

<!-- _class: seq late-note -->

# How a passkey works

![w:1060 The phone keeps a private key and unlocks it with face, fingerprint, or PIN. apple.com keeps only the public key. The site sends a challenge, the browser checks the domain, the phone signs, and the site verifies with the public key](assets/diagrams/en/passkey-basics.svg)

Each sign-in, the site sends a new challenge. Only your key can sign it

> Your face or fingerprint only unlocks the key. That data stays on your phone

---

<!-- _class: compare punch -->

# Passkeys can force the domain check

| Property        | By hand  | Password manager           | Passkey                          |
| --------------- | -------- | -------------------------- | -------------------------------- |
| Unique per site | Optional | Recommended                | **Required**                     |
| Strong enough   | Optional | Recommended                | **Required**                     |
| Domain check    | By eye   | Automatic, can be bypassed | **Automatic, can't be bypassed** |
| Stored secret   | Yes      | Yes                        | **No**                           |

Guarantees the domain name

Passwordless: no password to type

<!--
The view: phishing gave us, for the first time, a legitimate reason to force the right behavior.
Source: Jxck (April 2025). Not an official position of any standards body.
The check applies only when you sign in with a passkey. Most services still make registering optional.
The server stores only a public key. A leak can't be used to sign in.
Biometric data never leaves the device.
-->

---

<!-- _class: seq late-note -->

# Fooled, but nothing to hand over

![w:1060 With a passkey registered for apple.com, the browser check matches on the real site and signs in. On the fake site it doesn't match, so there is no signature and no secret to give](assets/diagrams/en/passkey-flow.svg)

The browser does the checking

> Spec: W3C Web Authentication. Simplified. The browser checks the site's domain (the RP ID)

<!--
Even if the user believes the fake site, no passkey exists for it.
The defense: even when fooled, you have nothing to give away.
The public key cryptography comes in the hands-on session.
-->

---

<!-- _class: compare late-note -->
<!-- _footer: "Photo: [Aldolat](https://commons.wikimedia.org/wiki/File:Yubikey4.jpg), CC BY-SA 4.0" -->

<style scoped>
section table { font-size: 23px; }
section th, section td { padding-top: 2px; padding-bottom: 2px; }
section h1 { margin-bottom: 20px; }
section > p { font-size: 28px; }
</style>

# Are synced passkeys two factors?

![bg right:22%](assets/photos/yubikey.webp)

|                      | Device-bound                          | Synced                                                     |
| -------------------- | ------------------------------------- | ---------------------------------------------------------- |
| Private key lives    | Inside one device                     | On several devices, via a sync service                     |
| Factors              | Face/PIN + what you have (the device) | Face/PIN + what you have (the device and the sync account) |
| Lost device          | Register again                        | Restore from sync                                          |
| NIST assurance level | AAL3 if conditions are met            | Up to AAL2                                                 |

Easier migration has a price. "Something you have" now includes the sync account

> AAL: the strength grade in NIST's US government guidelines. AAL3 is the highest. Source of the argument: Jxck (April 2025)

<!--
AAL: Authenticator Assurance Level. AAL3 is the highest.
Synced passkeys spread because they're convenient, and they broke the old rule that the key never leaves the device.
Whether they count as two factors is debated. Judge by which attacks they stop, not by counting factors.
-->

---

<!-- _class: seq punch -->

# Lose your phone. Then what?

![w:1060 Sign-in with a passkey is phishing-resistant, but recovery has several paths: sync account, backup key, help desk call, SMS or email link. Attackers pick the weakest path](assets/diagrams/en/recovery-paths.svg)

The stronger sign-in gets, the more attackers go after recovery

<!--
Recovery is the hardest part of rolling out passkeys.
If recovery falls back to a password or SMS, that is how strong the whole system is.
Ties back to vishing: the help desk reset.
Government services also need an option for people without a smartphone.
-->

---

<!-- _class: compare punch -->

# Who did we hand the checking to?

| Who                       | Gains                                    | Pays                           |
| ------------------------- | ---------------------------------------- | ------------------------------ |
| Users                     | No longer have to spot fakes             | Recovery after losing a device |
| Services                  | Defense that doesn't depend on attention | Building recovery processes    |
| Device and sync providers | Power as the sign-in platform            | Protecting sync accounts       |

How is this forcing different from a walled garden's review?

<!--
Back to the opening question. Leave it open.
Possible differences: an open spec, a choice of providers, no review needed for sites to join.
Possible similarities: dependence on a few providers, users can't check how it works.
-->

---

<!-- _class: compare late-note -->

# What passkeys stop, and what they don't

| Attack                               | Effect       | Why                       |
| ------------------------------------ | ------------ | ------------------------- |
| Credential theft on a fake site      | **Stops it** | Domain check              |
| Reuse of leaked passwords            | **Stops it** | No shared secret          |
| Cookies stolen by malware            | Out of scope | Happens after sign-in     |
| Impersonating users to the help desk | Out of scope | Attacks the reset process |
| Fake boss ordering a transfer        | Out of scope | The real user does it     |

> This holds only if passkeys are the only way to sign in. Keep passwords or SMS around and attackers pick the weaker one

<!--
A phishing proxy that steals the session during sign-in fails, because the domain check stops the sign-in. Cookies stolen from the device after a real sign-in are out of scope.
The deepfake case is "fake boss ordering a transfer".
What helps there: confirm through another channel, require two approvers, set transfer limits.
False information and checking who published something are topics for the later discussion.
-->

---

<!-- _class: compare late-note -->

# Passkey adoption

![w:620 Consumers who know passkeys: 90%. Consumers who turned one on for at least one account: 75%. Companies whose daily sign-in uses a phishable method: 57%](assets/diagrams/en/passkey-adoption.svg)

An estimated 7 billion passkeys are in use. More than half of companies still sign in with a phishable method

> Source: FIDO Alliance, State of Passkeys 2026 (11,000 consumers and 1,400 enterprise decision makers, 10 countries). 7 billion: FIDO Alliance estimate (October 2026)

<!--
This counts passkeys, not people. One person registers passkeys with many services, so the count is higher than the number of users.
57%: share naming a phishable method as employees' primary sign-in (Q10). Breakdown: password plus authenticator app 28%, password plus SMS or email code 18%, password only 11%. 90% is "aware" (only 7% not familiar at all).
Most participants' countries may not be among the 10 surveyed. Adoption rates don't tell you whether passkeys fit your country.
-->

---

<!-- _class: seq late-note -->

# One card for insurance and licence

![w:900 Simplified My Number Card diagram. The card face shows name, address, birth date, and an IC chip. It links to health insurance, a driving licence, and online procedures](assets/diagrams/en/mynumber-card.svg)

One card now serves as both an ID and an insurance card

> Source: Digital Agency, pages on health insurance (updated Feb 2026) and driving licence (updated Nov 2025)

<!--
The electronic certificate (public personal authentication) also allows identity checks online.
My Number insurance: a My Number Card that works as a health insurance card. Certificate of eligibility: a document issued to people without that card, so they can still receive care.
The card in the diagram is simplified and differs from the real card design.
Ask: in your country, is the public ID linked to insurance or to a driving licence?
-->

---

<!-- _class: compare late-note -->

# Convenient, but many issues remain

| Issue               | Detail                                                              |
| ------------------- | ------------------------------------------------------------------- |
| Reissuing the card  | Licence details must be recorded again at a licence centre          |
| Old insurance cards | Without My Number insurance, a certificate of eligibility is needed |
| Using both at once  | Reports say many people keep both the card and their old licence    |
| Concentrating data  | Errors or loss could have wide effects, critics note                |

More convenience also means more paperwork and reliance on one system

> Sources: Digital Agency pages on the driving licence and health insurance. Licence use and data concentration: press reports and commentary

<!--
When the card is reissued, licence details must be recorded again. A process that finishes in one step is still a challenge.
Concentrating data is two sides of one coin. The more one card does, the wider the impact of a failure in that system.
Ask: in your country, where do you rely on a single ID?
-->

---

<!-- _class: compare late-note -->

# Public services in the Asia-Pacific

| Country     | What happened                                                                                              |
| ----------- | ---------------------------------------------------------------------------------------------------------- |
| Australia   | myGov offers passkeys since June 2024. Users can turn off passwords. Over 200,000 had by end of 2024       |
| Singapore   | Singpass offers passkeys since July 2026, starting with iPhone (beta)                                      |
| Philippines | The central bank tells financial institutions to limit SMS and email OTPs (compliance deadline: June 2026) |
| India       | The Reserve Bank revised digital payment authentication rules (from April 2026). SMS OTP is still allowed  |

Some countries offer passkeys as an option. Others regulate

> Sources: itnews (March 2025), GovTech Singapore, BSP Circular No. 1213, RBI press release (September 2025)

<!--
In Australia, users turn passwords off themselves. Passwords weren't abolished.
Singapore chose device-bound passkeys, held in the Singpass app, so they can't be moved through the cloud and exploited for scams (GovTech, Annex A Passkeys Factsheet).
Philippines: the circular says to limit interceptable methods such as SMS and email OTPs. The "high-risk transactions" framing comes from later BSP statements and press coverage.
India: the RBI says the framework does not discontinue SMS OTP. Compliance by April 1, 2026.
If participants come from these countries, ask them to add or correct.
-->

---

<!-- _class: seq -->

# Hands-on: three methods in order

![w:1100 1, password: proof is what you know, you enter it, it works on a fake site. 2, MFA: what you know and have, you copy a code, it works on a fake site through a relay. 3, passkey: face or PIN plus what you have, your device signs, it doesn't work on a fake site. From passwords that work anywhere to proof that works only on that site](assets/diagrams/en/who-checks.svg)

After the break, on your own phone

> MFA: multi-factor authentication. OTP: one-time password

<!--
After the break, participants scan the demo site's QR code with their phones.
The demo site is a fictional service. Don't use real accounts.
Risks to discuss afterwards: password, leaks and reuse. MFA, SIM swap (tricking a carrier into issuing a SIM for someone else's number) and OTP relay. Passkey, recovery after losing the phone.
-->

---

<!-- _class: seq -->

# Hands-on: open the demo site on your phone

![w:320 QR code for the demo site](assets/qr-hands-on.svg)

[auth-playground.webdinojp.workers.dev](https://auth-playground.webdinojp.workers.dev/)

> Source: [shandyG/authentication-playground](https://github.com/shandyG/authentication-playground)

<!--
Scan the QR code with your phone camera, or type the URL below it.
The site is fictional. No real accounts, no everyday passwords.
-->

---

<!-- _class: seq -->

# Summary

1. A secure connection, trust in the other side, and the user's peace of mind are different things
1. Whether something is safe depends on who you protect, and from what
1. Passkeys replace passwords that work anywhere with proof that works only on that site
1. Still open: dependence on the devices and sync services that hold the keys, recovery, and attacks outside sign-in

---

<!-- _class: seq -->

# What public services can do next

1. Offer passkeys as a sign-in option
1. Harden recovery paths too (SMS codes, help desk)
1. Don't block password managers or pasting
1. Rethink "HTTPS means safe" in awareness materials
1. Keep an option for people without a smartphone

<!--
Each item comes from a slide in Part 2: passkeys, recovery, password managers, HTTPS.
Options for people without a smartphone include a security key or an in-person counter.
-->

---

<!-- _class: cover end seq -->
<!-- _paginate: false -->
<!-- _backgroundImage: url('assets/avatar-wave.jxl') -->
<!-- _backgroundSize: 210px -->
<!-- _backgroundPosition: right 70px bottom 30px -->
<!-- _backgroundRepeat: no-repeat -->

![WebDINO Japan](assets/webdino-logo-stacked.svg)

The question that remains

# Who should do the checking,<br>and on what terms?

> After the break: where your country stands, and who should do the checking

---

<!-- _class: part -->

After the tutorial

# Discussion

## Think alone, then share with the room

---

<!-- _class: compare late-note -->

# Public services in the Asia-Pacific

| Country     | What happened                                                                                              |
| ----------- | ---------------------------------------------------------------------------------------------------------- |
| Australia   | myGov offers passkeys since June 2024. Users can turn off passwords. Over 200,000 had by end of 2024       |
| Singapore   | Singpass offers passkeys since July 2026, starting with iPhone (beta)                                      |
| Philippines | The central bank tells financial institutions to limit SMS and email OTPs (compliance deadline: June 2026) |
| India       | The Reserve Bank revised digital payment authentication rules (from April 2026). SMS OTP is still allowed  |

Some countries offer passkeys as an option. Others regulate

> Sources: itnews (March 2025), GovTech Singapore, BSP Circular No. 1213, RBI press release (September 2025)

<!--
In Australia, users turn passwords off themselves. Passwords weren't abolished.
Singapore chose device-bound passkeys, held in the Singpass app, so they can't be moved through the cloud and exploited for scams (GovTech, Annex A Passkeys Factsheet).
Philippines: the circular says to limit interceptable methods such as SMS and email OTPs. The "high-risk transactions" framing comes from later BSP statements and press coverage.
India: the RBI says the framework does not discontinue SMS OTP. Compliance by April 1, 2026.
If participants come from these countries, ask them to add or correct.
-->

---

<!-- _class: share seq -->

# Discussion: where does your country stand?

| Item                                  | Your country (write alone) | Source |
| ------------------------------------- | -------------------------- | ------ |
| Public digital identity               |                            |        |
| Passwordless sign-in (passkeys, etc.) |                            |        |

> Alone, 5 minutes. Use the slide before this one, and write two lines per item

<!--
Steps:
1. Alone, 5 minutes: use the Asia-Pacific slide and write two lines for each row, with a source.
2. In pairs, 3 minutes: read each other's notes and compare.
3. Whole room: the next slide collects the issues.
If someone doesn't know their country's status, make it homework: find a source.
This is not a judgment of any government. The aim is to organise facts.
Public digital identity: a public way to prove who you are online (in Japan, the My Number Card).
-->

---

<!-- _class: share seq -->

# Share: name three issues

- Who gets left behind? (people without a smartphone, older people, people with disabilities)
- Who handles recovery? (help desk, sync provider, family)
- What does everyone depend on? (one provider, one device)

> Write the issues on the board. Close with: who should do the checking, and on what terms?

<!--
About 10 minutes in total. Pick three pairs to share, and write their issues on the board.
If the discussion stalls, ask: what if the front-desk staff are fooled? What if a sync account is taken over?
-->

---

<!-- _class: cover seq -->
<!-- _paginate: false -->
<!-- _backgroundImage: url('assets/avatar-wave.jxl') -->
<!-- _backgroundSize: 210px -->
<!-- _backgroundPosition: right 70px bottom 30px -->
<!-- _backgroundRepeat: no-repeat -->
<!-- _footer: "![h:24](assets/cc-by.svg) © 2026 渡邉浩平 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ja)" -->

![WebDINO Japan](assets/webdino-logo-horizontal.svg)

## 第1部 理念と啓蒙

# <a id="ja"></a>Web の「信頼」を問い直す

パスキー、デジタル ID、デジタルトラストの未来

> 2027年1月25日 · [English](#en)

![w:140 このスライドの QR コード](assets/qr-slides.webp)

[kou029w.github.io/intro-to-web-trust](https://kou029w.github.io/intro-to-web-trust/)

---

<!-- _class: seq -->
<!-- _backgroundImage: url('https://kou029w.github.io/me.webp') -->
<!-- _backgroundSize: 240px -->
<!-- _backgroundPosition: right 70px center -->
<!-- _backgroundRepeat: no-repeat -->

# 講師

渡邉浩平
[kou029w.github.io](https://kou029w.github.io/)

WebDINO Japan エンジニア

- Web 技術の研究開発
- 開発者向けの研修

---

<!-- _class: cols seq -->
<!-- _footer: "[一般社団法人 WebDINO Japan - www.webdino.org](https://www.webdino.org/)" -->

<style scoped>
section.cols { grid-template-columns: repeat(3, 1fr); column-gap: 40px; }
section.cols > p:nth-of-type(n+2) { grid-row: 3; font-size: 24px; }
section.cols > p:nth-of-type(2) { grid-column: 1; }
section.cols > p:nth-of-type(3) { grid-column: 2; }
section.cols > p:nth-of-type(4) { grid-column: 3; }
</style>

# ![h:72 WebDINO Japan](assets/webdino-logo-horizontal.svg)

Web とオープンを軸にする非営利組織。前身は Mozilla Japan

[![Web×IoT メイカーズチャレンジ PLUS](assets/webdino-webiotmakers.webp)](https://webiotmakers.github.io/)
OSSとWeb標準でIoTを学ぶ
イベント
[webiotmakers.github.io](https://webiotmakers.github.io/)

[![デジタル空間にもっと信頼を。Originator Profile](assets/webdino-op.webp)](https://originator-profile.org/)
Webの発信者を確かめられる
ようにする研究
[originator-profile.org](https://originator-profile.org/)

[![旅行プランを提案する Puda のチャット画面](assets/webdino-puda.webp)](https://github.com/webdino/puda-palafito)
AIに渡す個人データの粒度を
選べるようにする研究
[webdino/puda-palafito](https://github.com/webdino/puda-palafito)

---

<!-- _class: seq -->

# 信頼できるサイトはどちらか

![w:960 A は apple.com、B は аррӏө.com。どちらも HTTPS で、同じログイン画面を表示している](assets/diagrams/two-sites.svg)

<!--
挙手で確認。A、B、判断できない、の三択。
確認点：どちらも HTTPS であること。ページの見た目が同一であること。
この場では判断の根拠を2、3人に質問。正解はまだ示さない。違いに気付いた人がいれば、内容は伏せて後の演習へ。
正解はA。Bは全5文字がキリル文字の別ドメイン。啓蒙の「見た目が似た別の文字」で解説。
ページは説明用の架空の画面。Bは実在するドメインのため、参加者にアクセスさせない。
投影環境によっては「ө」の横線が見え、すぐに気付かれる可能性あり。会場のスクリーンで事前に確認する。
-->

---

<!-- _class: part -->
<!-- _backgroundImage: url('assets/avatar-point-left.jxl') -->
<!-- _backgroundSize: 260px -->
<!-- _backgroundPosition: right 90px center -->
<!-- _backgroundRepeat: no-repeat -->

PART 1

# 理念

## 信頼、自由、標準化

---

<!-- _class: seq late-note -->

# HTTPS があれば、本物か？

![w:900 HTTPS が保証するのは盗聴の防止、改ざんの検知、接続先ドメイン名の認証。運営者の誠実さ、コンテンツの真偽、サーバー内での情報の扱いは保証の外](assets/diagrams/https-scope.svg)

偽サイトも自分のドメインの証明書を取得でき、HTTPS で接続できる

> 答えは演習で。出典：Chromium Blog, An Update on the Lock Icon（2023年5月）

<!--
HTTPS の保証は、通信路と接続先のドメイン名まで。相手が誠実か、内容が正しいかは含まない。
参加者には既知の内容とみて、短く済ませる。
次の演習で、本物と見分けがつかないドメイン名に HTTPS が付く例を確かめる。
参加者への質問：自国の啓発資料に「HTTPS なら安全」という記述は残っているか。
-->

---

<!-- _class: compare late-note -->

# 安全と安心と信頼は別物

| 用語                  | 意味                                 | 判断の根拠         |
| --------------------- | ------------------------------------ | ------------------ |
| **安全**（safety）    | 許容できないリスクがない状態         | 測定、検証         |
| **安心**（assurance） | 裏切れば相手が損をする、という期待   | 監視、罰則、利害   |
| **信頼**（trust）     | 不確実な状況での、相手の意図への期待 | 相手についての情報 |

技術が提供できるのは安全。信頼には*判断材料*まで

> 安全：ISO/IEC Guide 51:2014 の定義の要約。安心と信頼：山岸俊男『信頼の構造』（1998年）の要約

<!--
日本語の「安心」は英訳が難しい語。日常語としては peace of mind に近い。
ここでは山岸の用語法に従い、assurance と対応づける。
参加者への質問：自国語に「安心」と「信頼」を区別する語はあるか。
-->

---

<!-- _class: seq late-note -->

# 信頼は買えない

![w:1060 安心は、裏切ると相手自身が損をする仕組みへの期待。信頼は、損得を除いても残る相手への期待](assets/diagrams/assurance-trust.svg)

Web は初対面の相手と日常的にやりとりする場。だから信頼が必要

> 山岸俊男『信頼の構造』（1998年）の概念整理に基づき作成

<!--
山岸の整理：相手の自己利益に根差した期待が安心。それを除いた残りが信頼。
監視や罰則は費用をかければ用意できる。信頼は、社会の全員で育てるもの。
-->

---

<!-- _class: compare punch -->

# 誰にとっての安全か

| 技術や仕組み       | 守られる人         | 同時に生じること     |
| ------------------ | ------------------ | -------------------- |
| 通信の暗号化       | 盗聴を避けたい市民 | 犯罪者の通信の秘匿   |
| 匿名化             | 内部告発者、記者   | 犯罪者の追跡の困難   |
| アプリストアの審査 | 操作を誤る利用者   | 手数料、競合への支配 |

「安全になった」と言う前に、誰を守るかを決める

<!--
論点の出典：Jxck「Web における Security, Safety, Trust の相対性」（2025年4月）。アプリストアの行の「競合への支配」は講師の補足。
盗聴者は犯罪者とは限らない。国家の場合もある。
暗号については、捜査機関だけが使える抜け道は安全に作れない、と多くの暗号研究者が指摘する。一者のための入口は、他者の入口にもなる。（Mozilla, 2026年12月も同旨）
行政官である参加者は、守る側と監視する側の両方の立場を持ちうる。
参加者への質問：自国で「安全のため」と説明される施策が守る相手は誰か。
-->

---

<!-- _class: cover -->
<!-- _footer: "写真：[Nick Webb](https://commons.wikimedia.org/wiki/File:This_is_for_Everyone.jpg), CC BY 2.0" -->

# "This is for everyone."

![bg left:44%](assets/photos/this-is-for-everyone.webp)

これはすべての人のためのもの

> Tim Berners-Lee（Web の発明者）、2012年ロンドンオリンピック開会式

<!--
Webの特徴：公開に許可が不要。特定の企業や国が所有しない。リンクで誰とでもつながる。
この開放性が、Webの価値と危険の両方の源。
-->

---

<!-- _class: seq -->

# 囲われた庭と、開かれた Web

![w:1060 Walled Garden は入口が一つで、管理者が審査と排除をする。オープンな Web は公開に許可が要らず、悪意ある参加者も入れる](assets/diagrams/walled-garden.svg)

<!--
Walled Garden（囲われた庭）：管理者が参加者とコンテンツを選別する閉じた環境。
典型例はスマートフォンのアプリストア。
審査があっても、不正なアプリの混入を完全には防げない。
-->

---

<!-- _class: compare -->
<!-- _footer: "写真：[Acabashi](https://commons.wikimedia.org/wiki/File:%27Lion_Gate%27_to_the_Walled_Garden_of_Parham_House,_West_Sussex,_England.jpg), CC BY-SA 4.0" -->

# Walled Garden の価値

![bg right:28%](assets/photos/walled-garden.webp)

| 観点             | Walled Garden                  | オープンな Web       |
| ---------------- | ------------------------------ | -------------------- |
| 得るもの         | 審査と一括排除による被害の抑制 | 許可不要の公開と参加 |
| 対価             | 手数料、公開可否の決定権       | 詐欺や偽情報への露出 |
| 真偽を確かめる人 | 管理者                         | 利用者               |

管理者の責任は重大、オープンにすることは重要だが担い手が必要

<!--
論点の出典：Jxck「Web における Security, Safety, Trust の相対性」（2025年4月）。
Walled Garden の利点も認める。操作を誤りやすい利用者や、端末を管理する企業には明確な利点。
手数料を安全の必要経費と見るか、搾取と見るかは、立場によって異なる。
管理者は企業の場合も政府の場合もある。
-->

---

<!-- _class: compare late-note -->

# 日本でもスマートフォンの開放が始動

| 論点     | 内容                                                                         |
| -------- | ---------------------------------------------------------------------------- |
| 自由の側 | 他社アプリストアや課金システムの妨害禁止、ブラウザーと検索エンジンの選択画面 |
| 安全の側 | セキュリティ、プライバシー、青少年保護に必要な措置は許容                     |
| 対象     | Apple、Google                                                                |

> スマホソフトウェア競争促進法（令和6年法律第58号）、2025年12月18日全面施行。所管は公正取引委員会

<!--
正当化の条件：保護に必要な行為であり、競争をより制限しない他の方法では目的の達成が困難な場合。
青少年の保護の具体例（公正取引委員会の指針）：
- 保護者の同意に基づき、代替課金を含む課金を未成年者に制限するペアレンタルコントロール
- 有害なコンテンツを扱う代替アプリストアの利用を、未成年者に制限するペアレンタルコントロール
- 代替アプリストアに、適切な年齢制限（レーティング）を求めること
- 代替アプリストアに、未成年者の情報のより厳格な保護（プロファイリングに基づくターゲティング広告をしない等）を求めること
具体的な想定例があるのは2つ。想定例36（代替アプリストアの制限）は、代替アプリストアに同等のペアレンタルコントロールがない場合に限って正当化。想定例77（課金の制限）は、代替課金を使うアプリ事業者に同等の機能がない場合に限って正当化。
同種の制度として EU のデジタル市場法（DMA）。日本は EU を参考にしつつ、事業者の事情も考慮した設計。
参加者への質問：自国に同様の議論はあるか。
-->

---

<!-- _class: compare punch -->

# 標準でも、安全と自由の対立は残る

| 標準     | 得るもの                 | 対価                       |
| -------- | ------------------------ | -------------------------- |
| HTTPS    | 盗聴の防止、改ざんの検知 | 捜査や通信障害の調査の困難 |
| パスキー | フィッシングへの耐性     | 端末と同期事業者への依存   |

標準の役割：対価を公開の場に出すこと

<!--
「標準なら安全と自由が両立する」という説明は不正確。
標準の価値は、対価を含めて議論と検証の対象にできること。
次の問いへの橋渡し：では、そのルールを誰が決めるのか。
-->

---

<!-- _class: compare late-note -->

# Web のルールを決めるのは誰か

| 決める人   | 手段           | 長所                     | 短所               |
| ---------- | -------------- | ------------------------ | ------------------ |
| 政府       | 法律           | 強制力、民主的な正統性   | 国境による限界     |
| 企業       | 製品、規約     | 速度                     | 自社の利益の優先   |
| 標準化団体 | 合意、公開仕様 | 国と企業を越えた相互運用 | 遅さ、強制力の欠如 |

> 標準化団体の例：W3C（HTML、WebAuthn など）、IETF（HTTP、TLS など）

<!--
三者は協働する関係。法律が標準を参照し、企業が標準を実装する。
HTML の仕様は現在 WHATWG が維持し、W3C と協力関係にある。質問が出た場合の補足。
-->

---

<!-- _class: cover -->
<!-- _footer: "写真：[Garrett A. Wollman](https://commons.wikimedia.org/wiki/File:David_D_Clark_in_office_%28cropped%29.jpg), CC BY 3.0" -->

# "We reject: kings, presidents and voting."

![bg left:34%](assets/photos/david-clark.webp)

王も大統領も投票も拒否する

> David Clark（1992年）。出典：RFC 7282, On Consensus and Humming in the IETF（2014年）

<!--
IETF の決め方は、反対意見の検討を経た「おおまかな合意」（rough consensus）。多数決は使わない。
投票を拒否する理由：頭数を数えると、少数者の技術的な懸念が埋もれるため。民主主義の否定とは別。
すべての反対意見を検討する。採用するかは別。
原文の続きは「おおまかな合意と動くコード」を信じるという趣旨。
-->

---

<!-- _class: seq late-note -->

# W3C の仕様には誰でも意見を出せる

![w:1040 会員企業、大学、市民団体、政府機関、招待専門家、事務局が参加し、作業草案、勧告候補、勧告と進む。間に公開レビュー、意見への対応、実装経験の確認がある](assets/diagrams/w3c-process.svg)

> W3C Process Document（2025年8月版）に基づく簡略図

<!--
合意できない参加者には、正式な異議（Formal Objection）の手続きあり。
パスキーの基盤である Web Authentication（WebAuthn）もこの手続きで標準化。
仕様と議論の多くは公開。行政官も公開レビューに参加可能。
-->

---

<!-- _class: cover -->

# "Technology is neither good nor bad; nor is it neutral."

技術は善でも悪でもない。そして、中立でもない

> Melvin Kranzberg（1986年）、Kranzberg の第1法則。Technology and Culture 27(3)

<!--
技術は社会の中で使われて初めて、効果と副作用を持つ。
例：DDT は当初、人類の恩恵とみなされた。広く使われて、脅威になった。
「中立ではない」とは、技術に価値判断が含まれるという意味。解釈は分かれる。
パスキーの仕様にも、どの安全を優先するかという判断が含まれている。Walled Garden の問いと同じ。
参加者への質問：この言葉は、あなたの仕事のどの判断に当てはまるか。
-->

---

<!-- _class: compare punch -->

# 標準化は民主的であろうとする試み

| 観点 | 民主的な要素             | 限界                           |
| ---- | ------------------------ | ------------------------------ |
| 参加 | 公開の議論、招待専門家   | 会費、渡航費、英語、時差       |
| 決定 | 合意の重視、異議の手続き | 継続参加できる組織への偏り     |
| 実装 | 複数の実装による検証     | 少数のブラウザー事業者の影響力 |

参加すれば、ルールの対象者から作り手へ

<!--
標準化は民主的であろうとする試み。完成形として理想化しない。
公開リポジトリでの意見提出は、会員でなくても可能な場合が多い。
広く使われるブラウザーエンジンは、Blink、WebKit、Gecko の3つ。
アジア太平洋からの参加はまだ少ない。
-->

---

<!-- _class: compare late-note -->

# 耐量子暗号への移行は、社会全体の仕事

Firefox は2024年から耐量子の鍵交換に対応。Firefox の安全な接続の52%に適用済み

| 政府への提言       | 内容                                               |
| ------------------ | -------------------------------------------------- |
| 移行を急ぐ         | 公共機関が率先し、中小組織とオープンソースを支える |
| 暗号の強度を保つ   | 例外的なアクセスは攻撃者の入口にもなる             |
| 独立した検証を守る | 研究者による欠陥の調査と報告を保障                 |
| 競争を保つ         | 少数企業への依存の回避                             |

> Mozilla Blog, Building collective resilience: A policy agenda for the post-quantum transition（2026年12月）

<!--
一般的な背景（記事外）：大規模な量子コンピューターは、現在の公開鍵暗号（RSA、楕円曲線）を解読しうる。今の通信を保存して将来解読する攻撃があるため、鍵交換から先に移行。ML-KEM は2024年8月に FIPS 203 として標準化。
記事から：NIST は2016年に公開の選定を開始。Mozilla は実環境での性能で選ぶよう主張した。Mozilla の暗号チームには ML-KEM の共同設計者の1人が在籍。
なぜ今か：記事は、NSA による即時移行の勧告に触れる。同時に、Firefox の現在の暗号には自信があるとも述べる。危機を煽る話にしない。
残りは、Web サイトやサーバーの対応に左右される。ブラウザーだけでは上げられない。
証明書と署名の移行は、まだこれから。
「暗号の強度を保つ」は、最後の討議の題材に直結。
執筆者は Mozilla の政策担当。独立したエンジン（Gecko）とルート証明書プログラムがあるから、他社に頼らず安全の変更を試して出荷できる、と記事は主張する。登壇者は元 Mozilla Japan。
参加者への質問：自国の公共機関に、移行の計画と期限はあるか。
時間が押したら省略可。
-->

---

<!-- _class: part -->
<!-- _backgroundImage: url('assets/avatar-think.jxl') -->
<!-- _backgroundSize: 250px -->
<!-- _backgroundPosition: right 90px center -->
<!-- _backgroundRepeat: no-repeat -->

PART 2

# 啓蒙

## 確かめる役割を人間から機械へ

---

<!-- _class: compare late-note -->

# ログイン情報を狙う攻撃は増えている

![bg right:44% contain](assets/diagrams/vishing-growth.svg)

- ビッシング（電話でだます詐欺）：2024年秋から法人口座の被害が急増。2025年の不正送金の被害額は過去最高
- フェイク（偽の映像や音声）：偽のビデオ会議で約2,560万米ドルを送金（2024年、香港）

> 出典：CrowdStrike（2025年2月）、警察白書（令和8年版）、Fortune（2024年5月）

<!--
ビッシング（vishing）：voice phishing。クイッシング（quishing）：QR code phishing。
CrowdStrike の +442% は、同社の観測による活動量の前期比。侵入件数そのものではない。独立の検証はまだ見つけていない。
Arup の事例：従業員は最初の連絡をフィッシングと疑っていた（香港警察の説明、2024年2月の報道）。疑念を解いたのが、偽の CFO と同僚が映るビデオ会議。送金したのは従業員本人で、パスキーでは防げない。
顔と声は、本人であることの証拠にならない。
参加者への質問：電話で送金や権限変更を頼まれたとき、あなたの職場は何で確かめるか。
-->

---

<!-- _class: compare late-note -->

# 手口の標的は人間の目と耳

| 手口               | 経路       | 見分けにくい理由           |
| ------------------ | ---------- | -------------------------- |
| ディープフェイク   | ビデオ会議 | 上司の顔と声を合成         |
| ビッシング         | 電話       | ヘルプデスクや取引先を詐称 |
| クイッシング       | QR コード  | 読み取るまで URL が不明    |
| 似た文字のドメイン | Web        | 見た目は正規ドメインと同一 |

どれも、人間の「本物らしさ」の判断を突く

> クイッシング：2026年1月から3月で146%増、その後は減少（Microsoft の観測）。ビッシングは2025年の侵入経路で2位（Mandiant）

<!--
ビッシング（vishing）：voice phishing。クイッシング（quishing）：QR code phishing。
QR コードはメールのフィルターを通りやすく、読み取りはスマートフォンで行うため、会社の端末の保護の外に出る。
数値は各社の顧客環境での観測。世界全体の件数ではない。
クイッシング：2026年1月の760万件から3月の1,870万件へ（Microsoft が検知したメール）。3月が頂点で、7〜9月は4〜6月から67%減。
脅威の大きさは、特定の対策の有効性を示さない。対策を選ぶ前に、どの攻撃をどの段階で防ぐかを確かめる。
-->

---

<!-- _class: seq late-note -->

# 侵入の入口はメールより電話

![w:1000 初期侵入経路の割合。脆弱性の悪用32%、音声フィッシング11%、侵害済み環境の転用10%、メールフィッシング6%](assets/diagrams/mtrends.svg)

典型例：ヘルプデスクへの電話で、多要素認証の再設定を依頼

> 出典：Mandiant, M-Trends 2026。2025年、世界。上位の抜粋で、合計は100%にならない

<!--
音声フィッシングが2位。メールフィッシングを上回る。
再設定の手続きが攻撃の入口になる。後半の「復旧」の話につながる。
-->

---

<!-- _class: share seq -->

# 演習：本物の公式サイトはどれか

モックアップ。実際には、どのドメインにもアクセスさせない

|                                   | 企業   | ドメイン名 |
| --------------------------------- | ------ | ---------- |
| ![h:40](assets/brands/apple.svg)  | Apple  | аррӏе.com  |
| ![h:40](assets/brands/google.svg) | Google | gооgle.com |
| ![h:40](assets/brands/paypal.svg) | PayPal | pаypal.com |
| ![h:40](assets/brands/line.svg)   | LINE   | lіne.me    |

> 本物と思うものに挙手（1つ選ぶ）

<!--
挙手で数える。答えは次のスライドで示す。
このリストは偽サイトの見た目を再現したもの。参加者にこれらのドメインを開かせない。
ロゴは Simple Icons（CC0）から。商標はそれぞれの企業に帰属する。
-->

---

<!-- _class: compare punch -->

# どれも偽物

| 企業   | 見えている名前 | Punycode（実際の表記） | 差し替えた文字           |
| ------ | -------------- | ---------------------- | ------------------------ |
| Apple  | аррӏе.com      | xn--80ak6aa92e.com     | а、р、ӏ、е（キリル文字） |
| Google | gооgle.com     | xn--ggle-55da.com      | о（キリル文字）の2か所   |
| PayPal | pаypal.com     | xn--pypal-4ve.com      | а（キリル文字）          |
| LINE   | lіne.me        | xn--lne-jhd.me         | і（キリル文字）          |

見た目では区別できない

<!--
答え合わせ。4つとも、見た目を本物と同じにした偽のドメイン。
本物は apple.com、google.com、paypal.com、line.me。
Punycode は、ブラウザーが内部で使うドメイン名の表記。xn-- で始まる。
ドメイン名の完全一致は、人ではなく機械が確かめる仕事。
-->

---

<!-- _class: seq late-note -->

# 1文字の置き換えで、ブラウザーの検査を通過

![w:1000 正規の apple.com はラテン文字、偽の аррӏө.com はキリル文字。コードポイントは違うが、見た目は同じ](assets/diagrams/homograph.svg)

Chrome は紛らわしいドメインを `xn--80ak6aa92e.com` のような記号列で表示。1文字の置き換えで回避

> 出典：Have I Been Squatted, Turning IDN edge cases into typosquats（2026年10月）

<!--
IDN：国際化ドメイン名（Internationalized Domain Name）。xn-- で始まる表記は Punycode。
аррӏе.com は2017年から Punycode 表示。2026年10月の調査では、Chrome 154 が аррӏө.com をそのまま表示。
Chrome は、全文字がラテン文字に似たキリル文字の一覧に含まれる場合、Punycode で表示。
「ө」（U+04E9）は一覧にないため、1文字の置き換えで検査を通過。有効な証明書もある。
Chrome の扱いは版によって変わる。1月25日の直前に、最新版での表示を確認する。
IDN 自体は、自国の文字でドメイン名を使うための正当な仕組み。キリル文字などの利用者に不利益を与えない対策が必要。
-->

---

<!-- _class: seq punch -->

# 多要素認証も、入力先を誤れば突破される

![w:1060 利用者が偽サイトにパスワードと OTP を入力し、攻撃者がそれを有効期限内に正規サイトへ中継してログインする](assets/diagrams/otp-relay.svg)

パスワード、SMS、OTP はどれもフィッシングに弱い

> OTP：ワンタイムパスワード。SMS や認証アプリで受け取る、使い捨ての数字

<!--
図は説明用の想定。аррӏө.com による実際の攻撃事例とは別。分類の出典：NIST SP 800-63B-4（2025年）。
OTP：ワンタイムパスワード。SMS、認証アプリのどちらも同じ弱点。
有効期限が30秒でも、自動化された中継には十分な長さ。
OTP は漏えいパスワードの使い回しには有効。無意味という主張ではない。
-->

---

<!-- _class: compare late-note -->

# パスワードマネージャー

| 問題     | 人間が管理       | パスワードマネージャー |
| -------- | ---------------- | ---------------------- |
| 強度     | 覚えやすい文字列 | 長い乱数               |
| 使い回し | 頻発             | サイトごとに別の値     |
| 偽サイト | 目視             | **ドメインを照合する** |

ドメイン名を照合

課題：利用は任意、利用者がパスワードをコピーして入力すれば迂回可能

> NIST SP 800-63B-4：検証者は、パスワードマネージャーと自動入力の利用を許可しなければならない（SHALL）

<!--
自動入力が動かないこと自体が、偽サイトの警告。しかし利用者は「不具合」と解釈し、手で貼り付ける場合がある。
サイト側が貼り付けや自動入力を妨げてきた歴史もある。
NIST は定期的なパスワード変更と、文字種の組み合わせの要求も禁止している。
義務づけられるのは「許可」まで。利用者に「使わせる」手段はない。
参加者への質問：自国の政府サイトの規則はどうなっているか。
-->

---

<!-- _class: seq late-note -->

# パスキーの仕組み

![w:1060 スマートフォンがプライベート鍵を持ち、顔、指紋、PIN で解除する。apple.com は公開鍵だけを持つ。サイトがチャレンジを送り、ブラウザーがドメインを照合し、端末が署名し、サイトが公開鍵で検証する](assets/diagrams/passkey-basics.svg)

毎回違うチャレンジに、鍵の持ち主だけが署名で答える

> 顔や指紋は端末内で鍵を解除するだけ。データは端末の中にとどまる

---

<!-- _class: compare punch -->

# パスキーは、照合を強制できる

| 性質                 | 手入力 | パスワードマネージャー | パスキー               |
| -------------------- | ------ | ---------------------- | ---------------------- |
| サイトごとに別の値   | 任意   | 推奨                   | **必須**               |
| 十分な強度           | 任意   | 推奨                   | **必須**               |
| ドメインの照合       | 目視   | 自動、回避できる       | **自動、回避できない** |
| サイトが保管する秘密 | あり   | あり                   | **なし**               |

ドメイン名を保証

パスワードレス：パスワードを入力しない

<!--
フィッシング対策という目的により、望ましい挙動を初めて正当に「強制」できる手段を得た、という見方。
出典：Jxck「Web における Security, Safety, Trust の相対性」（2025年4月）。標準化団体の公式見解ではない。
強制が及ぶのはパスキーでログインする場合だけ。登録するかどうかは多くのサービスで任意。
サーバーが保存するのは公開鍵だけ。漏えいしてもログインには使えない。
生体情報は端末の外に送信されない。
-->

---

<!-- _class: seq late-note -->

# だまされても、渡すものがない

![w:1060 apple.com 用のパスキーは、正規サイトではブラウザーの照合が一致して署名を生成し、偽サイトでは一致せず署名も渡す秘密もない](assets/diagrams/passkey-flow.svg)

照合はブラウザーの仕事

> 仕様：W3C Web Authentication。簡略化した図。ブラウザーが照合するのはサイトのドメイン（RP ID）

<!--
利用者が偽サイトを本物と信じても、偽サイト用のパスキーは存在しない。
防御の根拠は、だまされても渡すものがないこと。
公開鍵暗号の仕組みは、後半のハンズオンで説明。
-->

---

<!-- _class: compare late-note -->
<!-- _footer: "写真：[Aldolat](https://commons.wikimedia.org/wiki/File:Yubikey4.jpg), CC BY-SA 4.0" -->

<style scoped>
section table { font-size: 23px; }
section th, section td { padding-top: 2px; padding-bottom: 2px; }
section h1 { margin-bottom: 20px; }
section > p { font-size: 28px; }
</style>

# 同期型パスキーは、二要素か

![bg right:22%](assets/photos/yubikey.webp)

| 観点                 | 端末固定型                 | 同期型                                       |
| -------------------- | -------------------------- | -------------------------------------------- |
| プライベート鍵の場所 | 一つの端末の中             | 同期サービス経由で複数の端末                 |
| 認証の要素           | 生体認証/PIN＋所有（端末） | 生体認証/PIN＋所有（端末と同期用アカウント） |
| 端末をなくしたとき   | 再登録                     | 同期先から復元                               |
| NIST の保証レベル    | 条件を満たせば AAL3        | AAL2 まで                                    |

移行しやすさの代償：「所有」に同期用アカウントが追加

> AAL：米国政府の指針 NIST SP 800-63 が定める認証の強さの等級。AAL3 が最高。論点の出典：Jxck（2025年4月）

<!--
AAL：Authenticator Assurance Level。AAL3 が最も高い。
同期型は利便性で普及を進めた一方、プライベート鍵が端末から出ないという従来の前提を変えた。
二要素と呼べるかには議論がある。評価の軸は防げる攻撃。要素の数だけでは決まらない。
-->

---

<!-- _class: seq punch -->

# 端末をなくしたら、どう復旧するか

![w:1060 パスキーのログインはフィッシングに強いが、復旧には同期用アカウント、予備の認証器、ヘルプデスクへの電話、SMS やメールのリンクといった複数の経路がある。攻撃者は最も弱い経路を選ぶ](assets/diagrams/recovery-paths.svg)

ログインが強いほど、攻撃は復旧手続きへ

<!--
復旧はパスキー導入で最も難しい課題。
復旧の手段がパスワードや SMS なら、全体の強さはそこで決まる。
ビッシングの典型例（ヘルプデスクでの再設定）とつながる。
行政サービスでは、スマートフォンを持たない人への代替手段も要る。
-->

---

<!-- _class: compare punch -->

# 確かめる役割を、誰に任せたのか

| 立場               | 得るもの               | 対価                       |
| ------------------ | ---------------------- | -------------------------- |
| 利用者             | 真偽の判別からの解放   | 端末をなくしたときの復旧   |
| サービス           | 注意力に頼らない防御   | 復旧手続きの整備           |
| 端末や同期の事業者 | 認証基盤としての影響力 | 同期用アカウントを守る責任 |

この強制は、Walled Garden の審査と何が違うのか

<!--
理念の問いへの回帰。結論は示さない。
違いの候補：公開された仕様、複数の事業者からの選択、サイト側の参加に審査が不要。
共通点の候補：少数の事業者への依存、利用者が仕組みを検証する難しさ。
-->

---

<!-- _class: compare late-note -->

# パスキーで防げるもの、防げないもの

| 攻撃                           | 効果       | 理由                   |
| ------------------------------ | ---------- | ---------------------- |
| 偽サイトでの詐取               | **防げる** | ドメインの照合         |
| 漏えいパスワードの使い回し     | **防げる** | 共有する秘密がない     |
| マルウェアによる Cookie の窃取 | 対象外     | 認証の後の攻撃         |
| ヘルプデスクへのなりすまし     | 対象外     | 再設定の手続きへの攻撃 |
| 偽の上司による送金指示         | 対象外     | 本人による正規の操作   |

> 条件：ログイン手段がパスキーのみ。パスワードや SMS が残れば、攻撃者は弱い方を選択

<!--
サインイン中にセッションを盗む中継型のフィッシングは、ドメインの照合でログイン自体が成立しない。対象外なのは、正規のログイン後に端末から盗まれる Cookie。
ディープフェイクの事例は「偽の上司による送金指示」に該当。
必要な対策は、別経路での確認、複数人による承認、送金限度額など。
偽情報や発信者の確認は、後半のディスカッションの主題。
-->

---

<!-- _class: compare late-note -->

# パスキーの普及

![w:620 パスキーを知っている消費者は90%、1つ以上で有効にした消費者は75%、日常ログインがフィッシングに弱い方式の企業は57%](assets/diagrams/passkey-adoption.svg)

推計70億のパスキーが使われている。企業の過半は、まだフィッシングに弱い方式でログイン

> 出典：FIDO Alliance, State of Passkeys 2026（消費者11,000人、企業1,400人、10か国）。推計70億：FIDO Alliance（2026年10月）

<!--
数えたのはパスキーの個数（利用者数とは別）。1人が複数のサービスに登録するため、個数は利用者数を上回る。
57%は、従業員の主なログイン方式がフィッシング耐性のない方式だと答えた組織の割合。
消費者の90%は「知っている」と答えた割合（「まったく知らない」は7%）。
調査の10か国に、参加者の国の多くは含まれない可能性。普及率は、自国に適しているかの根拠にはならない。
参加者への質問：自国の職場では、どの方式でログインしているか。
-->

---

<!-- _class: seq late-note -->

# マイナンバーカードに、保険証と免許証

![w:900 マイナンバーカードの簡略図。カードの表面に、氏名、住所、生年月日、IC チップ。保険証、運転免許証、オンライン手続きにつながる](assets/diagrams/mynumber-card.svg)

1枚のカードで、身分証と保険証の役割を兼ねる

> 出典：デジタル庁「マイナンバーカードの健康保険証利用」（2026年2月更新）、「マイナンバーカードの運転免許証利用」（2025年11月更新）

<!--
電子証明書（公的個人認証）を使えば、オンラインの本人確認もできる。
カードの図は簡略図。実物の券面とは異なる。
マイナ保険証：健康保険証の機能を持つマイナンバーカード。資格確認書：マイナ保険証がない人に発行される、保険診療を受けるための書類。
参加者への質問：あなたの国の公的な身分証は、保険や運転免許と一体化しているか。
-->

---

<!-- _class: compare late-note -->

# 便利になった。だが、運用の課題はまだ多い

| 課題           | 内容                                                                            |
| -------------- | ------------------------------------------------------------------------------- |
| カードの再交付 | 再交付のあと、免許センターで免許情報を再度記録する手続きが要る                  |
| 保険証の廃止   | マイナ保険証を持たない人は、資格確認書が必要                                    |
| 免許証の併用   | 従来の免許証と2枚持つ人が多いとの報道                                           |
| 情報の集約     | 1枚に身分証と保険証の役割が集まり、紛失や誤った紐付けの影響が大きいと指摘される |

便利さの裏に、手続きの負担と、一つの仕組みへの依存

> 出典：デジタル庁「マイナンバーカードの運転免許証利用」「マイナンバーカードの健康保険証利用」。免許証の併用、情報の集約：報道と指摘

<!--
カードを更新すると、免許情報の再記録が必要になる。手続きを一度で済ませる仕組みは、まだ課題。
情報の集約は、利便性と表裏。一つのカードに頼るほど、その仕組みの障害の影響が広がる。
参加者への質問：自国で、一つの身分証に頼る場面はどこか。
-->

---

<!-- _class: compare late-note -->

# アジア太平洋の公共分野の動き

| 国             | 動き                                                                            |
| -------------- | ------------------------------------------------------------------------------- |
| オーストラリア | myGov で提供（2024年6月〜）。パスワードの無効化は任意。2024年末で20万人超が実施 |
| シンガポール   | Singpass で提供（2026年7月〜、iPhone から、ベータ版）                           |
| フィリピン     | 中央銀行が金融機関に SMS やメールの OTP の利用制限を要求（期限：2026年6月）     |
| インド         | 準備銀行がデジタル決済の認証規則を改定（2026年4月適用）。SMS OTP も引き続き可   |

選択肢として追加する国、規制で求める国

> 出典：itnews（2025年3月）、GovTech Singapore、フィリピン中央銀行 Circular No. 1213、インド準備銀行の発表（2025年9月）

<!--
オーストラリアは、利用者が自分でパスワードを無効にする方式。「パスワードの廃止」とは別。
シンガポールは端末固定型を採用。Singpass アプリが鍵を持ち、クラウド経由で移せないため詐欺に悪用されにくい、という説明（GovTech、Annex A Passkeys Factsheet）。
フィリピン：通達は、SMS やメールの OTP など傍受されうる方式の利用制限を求める。「高リスク取引」という説明は、その後の中央銀行の発言や報道による。
インド：準備銀行は SMS の OTP を廃止しないと明言。適用は2026年4月1日。
参加者に該当国の出身者がいる場合、補足と訂正を依頼。
-->

---

<!-- _class: seq -->

# ハンズオン：3つの方式を順に試す

![w:1100 1 パスワード：証明は知識、入力は人、偽サイトで使える。2 多要素認証：知識と所有、人がコードを書き写す、中継されて偽サイトで使える。3 パスキー：生体認証か PIN と所有、端末が署名する、偽サイトで使えない。どこでも使えるパスワードから、そのサイトでしか使えない証明へ](assets/diagrams/who-checks.svg)

休憩後、自分のスマートフォンでデモサイトを利用

> 多要素認証（MFA）：複数の要素で本人を確かめる方式。OTP：ワンタイムパスワード

<!--
休憩の後、スマートフォンでデモサイトの QR コードを読み取って始める。
デモサイトは架空のサービス。実在のアカウントは使わない。
試した後に考えるリスク：パスワードは漏えいと使い回し。多要素認証は SIM スワップ（携帯電話事業者をだまして、他人の電話番号の SIM を再発行させる攻撃）と OTP の中継。パスキーは端末をなくしたときの復旧。
-->

---

<!-- _class: seq -->

# スマートフォンでデモサイトを開く

![w:320 デモサイトの QR コード](assets/qr-hands-on.svg)

[auth-playground.webdinojp.workers.dev](https://auth-playground.webdinojp.workers.dev/)

> ソースコード：[shandyG/authentication-playground](https://github.com/shandyG/authentication-playground)

<!--
カメラで QR コードを読み取る。読み取れなければ、下の URL を入力。
架空のサービス。実在のアカウントも普段のパスワードも使わない。
-->

---

<!-- _class: seq -->

# 理念と啓蒙のまとめ

1. 通信の安全、相手への信頼、利用者の安心は別物
1. 安全の評価は、誰を何から守るか次第
1. パスキー：どこでも使えるパスワードから、そのサイト専用の証明へ
1. 残る課題：鍵を持つ端末と同期サービスへの依存、復旧、ログイン外の攻撃

---

<!-- _class: seq -->

# 公共サービスで、次にできること

1. パスキーをログインの選択肢に加える
1. 復旧手続き（SMS、ヘルプデスク）も強くする
1. パスワードマネージャーと貼り付けを妨げない
1. 啓発資料の「HTTPS なら安全」を見直す
1. スマートフォンを持たない人の選択肢を残す

<!--
いずれも第2部のスライドから：パスキー、復旧、パスワードマネージャー、HTTPS。
スマートフォンを持たない人の選択肢の例：セキュリティキー、対面の窓口。
-->

---

<!-- _class: cover end seq -->
<!-- _paginate: false -->
<!-- _backgroundImage: url('assets/avatar-wave.jxl') -->
<!-- _backgroundSize: 210px -->
<!-- _backgroundPosition: right 70px bottom 30px -->
<!-- _backgroundRepeat: no-repeat -->

![WebDINO Japan](assets/webdino-logo-stacked.svg)

残る問い

# 確かめる役割を、<br>誰に、どの条件で任せるか

> 後半：自国の状況と、確かめる役割についての討議

---

<!-- _class: part -->

チュートリアルの後

# 討議

## 一人で整理し、全体で共有

---

<!-- _class: compare late-note -->

# アジア太平洋の公共分野の動き

| 国             | 動き                                                                            |
| -------------- | ------------------------------------------------------------------------------- |
| オーストラリア | myGov で提供（2024年6月〜）。パスワードの無効化は任意。2024年末で20万人超が実施 |
| シンガポール   | Singpass で提供（2026年7月〜、iPhone から、ベータ版）                           |
| フィリピン     | 中央銀行が金融機関に SMS やメールの OTP の利用制限を要求（期限：2026年6月）     |
| インド         | 準備銀行がデジタル決済の認証規則を改定（2026年4月適用）。SMS OTP も引き続き可   |

選択肢として追加する国、規制で求める国

> 出典：itnews（2025年3月）、GovTech Singapore、フィリピン中央銀行 Circular No. 1213、インド準備銀行の発表（2025年9月）

<!--
オーストラリアは、利用者が自分でパスワードを無効にする方式。「パスワードの廃止」とは別。
シンガポールは端末固定型を採用。Singpass アプリが鍵を持ち、クラウド経由で移せないため詐欺に悪用されにくい、という説明（GovTech、Annex A Passkeys Factsheet）。
フィリピン：通達は、SMS やメールの OTP など傍受されうる方式の利用制限を求める。「高リスク取引」という説明は、その後の中央銀行の発言や報道による。
インド：準備銀行は SMS の OTP を廃止しないと明言。適用は2026年4月1日。
参加者に該当国の出身者がいる場合、補足と訂正を依頼。
-->

---

<!-- _class: share seq -->

# 討議：自分の国は、どこまで来ているか

| 項目                           | 自国の状況（一人で書く） | 出典 |
| ------------------------------ | ------------------------ | ---- |
| 公的なデジタル個人確認         |                          |      |
| パスワードレス（パスキーなど） |                          |      |

> 1人で5分。直前のスライドを使い、項目ごとに2行ずつ書く

<!--
手順：
1. 一人で5分：アジア太平洋のスライドを参照し、自国の2項目を書く。出典も書く。
2. ペアで3分：書いたものを読み合い、違いを確認する。
3. 全体で：次のスライドで課題を挙げる。
自国の状況が分からない人は、出典を探す宿題にする。
国や政府の評価が目的ではない。事実を整理するのが目的。
「公的なデジタル個人確認」：オンラインで本人を確かめる公的な仕組み（日本ならマイナンバーカード）。
-->

---

<!-- _class: share seq -->

# 共有：課題を3つ挙げる

- 取り残される人は誰か（端末を持たない人、高齢の人、障害のある人）
- 復旧は誰が担うか（窓口、同期事業者、家族）
- 何に依存しているか（一つの事業者、一つの端末）

> 出た課題を板書。最後の問い「確かめる役割を、誰に、どの条件で任せるか」で回収する

<!--
全体で約10分。ペアの共有から3組を指名し、課題を板書する。
議論が止まったら問う：窓口の職員がだまされたら。同期用のアカウントが乗っ取られたら。
-->

---

<!-- _class: refs -->

# References / 参考文献

- Chromium Blog, [An Update on the Lock Icon](https://blog.chromium.org/2023/05/an-update-on-lock-icon.html), 2023
- Jxck, [Web における Security, Safety, Trust の相対性](https://blog.jxck.io/entries/2025-04-03/security-safety-trust.html), 2025
- ISO/IEC Guide 51:2014, Safety aspects: Guidelines for their inclusion in standards
- 山岸俊男『信頼の構造：こころと社会の進化ゲーム』東京大学出版会、1998年
- 公正取引委員会, [スマホソフトウェア競争促進法](https://www.jftc.go.jp/msca/)
- IETF, [RFC 7282, On Consensus and Humming in the IETF](https://www.rfc-editor.org/rfc/rfc7282.html), 2014
- Melvin Kranzberg, "Technology and History: 'Kranzberg's Laws'", _Technology and Culture_ 27(3), 1986
- W3C, [Process Document](https://www.w3.org/policies/process/), 2025
- Mozilla Blog, [Building collective resilience: A policy agenda for the post-quantum transition](https://blog.mozilla.org/en/mozilla/internet-policy/post-quantum-transition-policy-agenda/), 2026
- W3C, [Web Authentication Level 3](https://www.w3.org/TR/webauthn-3/), 2026
- NIST, [SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html), 2025

---

<!-- _class: refs -->

# References (cont.) / 参考文献（続き）

- Microsoft Security Blog, [Email threat landscape: Q1 2026](https://www.microsoft.com/en-us/security/blog/2026/04/30/email-threat-landscape-q1-2026-trends-and-insights/), [Q3 2026](https://www.microsoft.com/en-us/security/blog/2026/11/05/email-threat-landscape-q3-2026-trends-and-insights/), 2026
- Fortune, [Arup deepfake fraud](https://fortune.com/europe/2024/05/17/arup-deepfake-fraud-scam-victim-hong-kong-25-million-cfo/), 2024
- Mandiant, [M-Trends 2026](https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026), 2026
- Have I Been Squatted, [Turning IDN edge cases into typosquats](https://haveibeensquatted.com/blog/turning-idn-edge-cases-into-typosquats), 2026
- FIDO Alliance, [State of Passkeys 2026](https://fidoalliance.org/the-state-of-passkeys-2026/), 2026
- FIDO Alliance, [7 billion passkeys and counting](https://fidoalliance.org/7-billion-passkeys-and-counting-the-next-chapter-of-passwordless-authentication/), 2026
- itnews, [Over 200,000 myGov users disable passwords](https://www.itnews.com.au/news/over-200000-mygov-users-disable-passwords-in-passkey-shift-615664), 2025
- GovTech Singapore, [Singpass launches passkeys](https://www.tech.gov.sg/media/singpass-launches-passkeys-a-safer-login-method/), 2026
- Bangko Sentral ng Pilipinas, [Circular No. 1213](https://www.bsp.gov.ph/Regulations/Issuances/2025/1213.pdf), 2025
- Reserve Bank of India, [Press release 2025-2026/1165](https://www.rbi.org.in/Scripts/BS_PressReleaseDisplay.aspx?prid=61282), 2025
- CrowdStrike, [2025 Global Threat Report](https://www.crowdstrike.com/en-us/press-releases/crowdstrike-releases-2025-global-threat-report), 2025
- 警察庁, [警察白書（令和8年版）第3章](https://www.npa.go.jp/hakusyo/r08/pdf/06_dai3sho.pdf), 2026
- デジタル庁, [マイナンバーカードの運転免許証利用](https://www.digital.go.jp/policies/mynumber/drivers-license), [健康保険証利用](https://www.digital.go.jp/policies/mynumber/insurance-card), 2026

---

<!-- _class: refs -->

# Image credits / 画像クレジット

Via Wikimedia Commons. Resized and cropped / Wikimedia Commons より。縮小、トリミングして使用

- Nick Webb, [This is for Everyone](https://commons.wikimedia.org/wiki/File:This_is_for_Everyone.jpg), 2012, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)
- Acabashi, ['Lion Gate' to the Walled Garden of Parham House](https://commons.wikimedia.org/wiki/File:%27Lion_Gate%27_to_the_Walled_Garden_of_Parham_House,_West_Sussex,_England.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- Garrett A. Wollman, [David D Clark in office](https://commons.wikimedia.org/wiki/File:David_D_Clark_in_office_%28cropped%29.jpg), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
- Logos: [Simple Icons](https://simpleicons.org/), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Brand names and logos belong to their owners / ロゴ：Simple Icons（CC0 1.0）。商標はそれぞれの企業に帰属
- Aldolat, [Yubikey4.jpg](https://commons.wikimedia.org/wiki/File:Yubikey4.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

---

<style scoped>
section p:has(small) { font-size: 18px; line-height: 1.6; }
section small { font-size: 1em; }
</style>

## Feedback / フィードバック

[Edit / 編集する](https://github.com/kou029w/intro-to-web-trust/edit/main/README.md) / [Report an issue / 問題を報告する](https://github.com/kou029w/intro-to-web-trust/issues/new)

![h:28](assets/cc-by.svg)

<small>© 2026 Kohei Watanabe / 渡邉浩平. Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (except logos, illustrations, screenshots and photos) / この資料は [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ja) で利用できます（ロゴ、イラスト、スクリーンショット、写真を除く）</small>
<small>Photos follow the licenses in the image credits / 写真は画像クレジットに記載の各ライセンスに従う</small>
<small>The WebDINO logo is a registered trademark of WebDINO Japan (Reg. No. 6056882) / WebDINO のロゴは一般社団法人 WebDINO Japan の登録商標です（商標登録第 6056882 号）</small>

<script type="module">
document.querySelectorAll('a:not([href^="#"])').forEach(function (a) {
  Object.assign(a, {
    target: "_blank",
    rel: "noreferrer",
  });
});
</script>
