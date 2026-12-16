---
marp: true
theme: training
lang: ja
size: 16:9
paginate: true
transition: fade 0.3s
title: Webの「信頼」を問い直す
description: パスキー、デジタルID、デジタルトラストの未来
---

<!-- _class: cover seq -->
<!-- _paginate: false -->
<!-- _backgroundImage: url('assets/avatar-wave.jxl') -->
<!-- _backgroundSize: 210px -->
<!-- _backgroundPosition: right 70px bottom 30px -->
<!-- _backgroundRepeat: no-repeat -->

![WebDINO Japan](assets/webdino-logo-horizontal.svg)

## 第1部 理念と啓蒙

# Web の「信頼」を問い直す

パスキー、デジタル ID、デジタルトラストの未来

> 2027年1月25日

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

<!-- _class: day late-note -->

<style scoped>
section.day th, section.day td { padding-top: 2px; padding-bottom: 2px; }
</style>

# 90分の流れ

| 経過 | 内容                       | 確かめること               |
| ---- | -------------------------- | -------------------------- |
| 0:00 | 最初の問い                 | どちらのサイトを信頼するか |
| 0:05 | 鍵マーク、安全、安心、信頼 | 技術が保証する範囲         |
| 0:20 | 開かれた Web と標準化      | Web のルールを決める人     |
| 0:37 | 討議                       | 安全と自由の対立           |
| 0:45 | なりすましの手口           | 人間の目と耳の限界         |
| 0:55 | 演習                       | ドメインの判別             |
| 1:03 | パスキーの本質と射程       | 確かめる役割の移動         |
| 1:20 | 復旧、普及、ハンズオンへ   | 残る課題                   |

> 後半はスマートフォンでのパスキー設定（ハンズオン）とディスカッション

<!--
理念45分（導入を含む）、啓蒙45分。
-->

---

<!-- _class: seq -->

# 信頼できるサイトはどちらか

![w:960 A は apple.com、B は аррӏө.com。どちらも鍵マークと同じログイン画面を表示している](assets/diagrams/two-sites.svg)

<!--
挙手で確認。A、B、判断できない、の三択。
確認点：どちらにも鍵マークがあること。ページの見た目が同一であること。
この場では正解を示さず、判断の根拠を2、3人に質問。違いに気付いた人がいれば、内容は伏せて後の演習へ。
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

# 鍵マークが保証するのは、通信路と接続先

![w:900 HTTPS が保証するのは盗聴の防止、改ざんの検知、接続先ドメイン名の認証。運営者の誠実さ、コンテンツの真偽、サーバー内での情報の扱いは保証の外](assets/diagrams/https-scope.svg)

偽サイトも自分のドメインの証明書を取れる。鍵マークは偽サイトにも付く

> Chrome は2023年に鍵マークを廃止した。鍵マークの意味を正しく理解していた人は11%。出典：Chromium Blog, An Update on the Lock Icon（2023年5月）

<!--
参加者には既知の内容。ここは短く済ませ、「接続が安全」と「相手が信頼できる」は別の命題、という点だけ押さえる。
OV証明書とEV証明書は組織の実在確認を含む。ただし主要ブラウザーは、EV証明書の組織名のアドレスバー表示を2019年に廃止。
参加者への質問：自国の啓発資料に「鍵マークを確認」という記述は残っているか。
-->

---

<!-- _class: compare late-note -->

# 安全、安心、信頼は別のもの

| 用語                  | 意味                                 | 判断の根拠         |
| --------------------- | ------------------------------------ | ------------------ |
| **安全**（safety）    | 許容できないリスクがない状態         | 測定、検証         |
| **安心**（assurance） | 相手が裏切らない仕組みへの期待       | 監視、罰則、利害   |
| **信頼**（trust）     | 不確実な状況での、相手の意図への期待 | 相手についての情報 |

技術が直接提供できるのは、安全と、信頼の*判断材料*

> 安全：ISO/IEC Guide 51:2014 の定義の要約。安心と信頼：山岸俊男『信頼の構造』（1998年）の要約

<!--
日本語の「安心」は英訳が難しい語。日常語としては peace of mind に近い。
ここでは山岸の用語法に従い、assurance と対応づける。
参加者への質問：自国語に「安心」と「信頼」を区別する語はあるか。
-->

---

<!-- _class: seq late-note -->

# 安心はお金で買える。信頼は買えない

![w:1060 安心は、裏切ると相手自身が損をする仕組みへの期待。信頼は、損得を除いても残る相手への期待](assets/diagrams/assurance-trust.svg)

Web は初対面の相手とつながる場所。不確実性が大きく、信頼が要る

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
| アプリストアの審査 | 操作を誤る利用者   | 競合する事業者の排除 |

守る相手を決めない限り、「安全になった」は評価できない

<!--
論点の出典：Jxck「Web における Security, Safety, Trust の相対性」（2025年4月）。
盗聴者は犯罪者とは限らない。国家の場合もある。
行政官である参加者は、守る側と監視する側の両方の立場を持ちうる。
参加者への質問：自国で「安全のため」と説明される施策が守る相手は誰か。
-->

---

<!-- _class: cover -->

# "This is for everyone."

これは、すべての人のためのもの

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

# 囲うことにも価値がある

| 観点             | Walled Garden                    | オープンな Web           |
| ---------------- | -------------------------------- | ------------------------ |
| 得るもの         | 審査と一括排除による被害の抑制   | 許可のいらない公開と参加 |
| 対価             | 手数料、公開の可否を握られること | 詐欺や偽情報への露出     |
| 真偽を確かめる人 | 管理者                           | 利用者                   |

大規模な管理者が担う安全は、実在する価値。開放するだけでは、代わりは生まれない

<!--
論点の出典：Jxck「Web における Security, Safety, Trust の相対性」（2025年4月）。
Walled Garden を悪として扱わない。操作を誤りやすい利用者や、端末を管理する企業には明確な利点。
手数料を安全の必要経費と見るか、搾取と見るかは、立場によって異なる。
管理者は企業の場合も政府の場合もある。
-->

---

<!-- _class: compare late-note -->

# 日本でも、スマートフォンの開放が始まった

| 論点     | 内容                                                                                   |
| -------- | -------------------------------------------------------------------------------------- |
| 自由の側 | 他社のアプリストアや課金システムを妨げる行為の禁止、ブラウザーと検索エンジンの選択画面 |
| 安全の側 | セキュリティ、プライバシー、青少年の保護に必要な措置の許容                             |
| 対象     | Apple、Google                                                                          |

争点は、開放した後の安全を誰が担うか

> スマホソフトウェア競争促進法（令和6年法律第58号）、2025年12月18日に全面施行。所管は公正取引委員会

<!--
正当化の条件：保護に必要な行為であり、競争をより制限しない他の方法では目的の達成が困難な場合。
青少年の保護の具体例（公正取引委員会の指針）：
- 保護者の同意に基づき、代替課金を含む課金を未成年者に制限するペアレンタルコントロール
- 有害なコンテンツを扱う代替アプリストアの利用を、未成年者に制限するペアレンタルコントロール
- 代替アプリストアに、適切な年齢制限（レーティング）を求めること
- 代替アプリストアに、未成年者の情報のより厳格な保護（プロファイリングに基づくターゲティング広告をしない等）を求めること
いずれも、代替アプリストア側が同等の機能を提供していない場合に限って正当化される（想定例36、77）。
同種の制度として EU のデジタル市場法（DMA）。日本は EU を参考にしつつ、事業者の事情も考慮した設計。
参加者への質問：自国に同様の議論はあるか。
-->

---

<!-- _class: compare punch -->

# 標準も、安全と自由の対立は解消しない

| 標準     | 得るもの             | 対価                       |
| -------- | -------------------- | -------------------------- |
| HTTPS    | 盗聴と改ざんの防止   | 捜査や通信障害の調査の困難 |
| パスキー | フィッシングへの耐性 | 端末と同期事業者への依存   |

標準にできるのは、対価を公開の場で議論できるようにすること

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
| 標準化団体 | 合意、公開仕様 | 国と企業を越えた相互運用 | 時間、強制力がない |

> 標準化団体の例：W3C（HTML、WebAuthn など）、IETF（HTTP、TLS など）

<!--
三者は排他的ではない。法律が標準を参照し、企業が標準を実装する関係。
HTML の仕様は現在 WHATWG が維持し、W3C と協力関係にある。質問が出た場合の補足。
-->

---

<!-- _class: cover -->

# "We reject: kings, presidents and voting."

王も、大統領も、投票も拒否する

> David Clark（1992年）。出典：RFC 7282, On Consensus and Humming in the IETF（2014年）

<!--
IETF は多数決ではなく、反対意見の検討を経た「おおまかな合意」（rough consensus）で決める。
投票の拒否は民主主義の否定ではない。頭数を数えると、少数者の技術的な懸念が埋もれるため。
すべての反対意見を検討する。ただし、すべてを採用するわけではない。
原文の続きは「おおまかな合意と動くコード」を信じるという趣旨。
-->

---

<!-- _class: seq late-note -->

# W3C では、誰でも仕様に意見を出せる

![w:1040 会員企業、大学、市民団体、政府機関、招待専門家、事務局が参加し、作業草案、勧告候補、勧告と進む。間に公開レビュー、意見への対応、実装経験の確認がある](assets/diagrams/w3c-process.svg)

> W3C Process Document（2025年8月版）に基づく簡略図

<!--
合意できない参加者には、正式な異議（Formal Objection）の手続きあり。
パスキーの基盤である Web Authentication（WebAuthn）もこの手続きで標準化。
仕様と議論の多くは公開。行政官も公開レビューに参加可能。
-->

---

<!-- _class: cover -->

# "The Internet is for End Users"

インターネットは価値中立ではない。利害が対立したら、エンドユーザーを優先する

> RFC 8890（2020年）。IAB による情報提供文書で、標準仕様ではない

<!--
RFC 8890 のエンドユーザー：インターネットを使う人間。サービスを提供する事業者や、ネットワークの運用者ではない。
技術仕様は価値判断を含む。パスキーの仕様も同じ。
誰の利益を優先するかという問いは、政策立案と共通。
-->

---

<!-- _class: compare punch -->

# 標準化は、民主的であろうとする試み

| 観点 | 民主的な要素             | 限界                           |
| ---- | ------------------------ | ------------------------------ |
| 参加 | 公開の議論、招待専門家   | 会費、渡航費、英語、時差       |
| 決定 | 合意の重視、異議の手続き | 続けて参加できる組織への偏り   |
| 実装 | 複数の実装による検証     | 少数のブラウザー事業者の影響力 |

参加すれば、ルールの対象者から作り手に変わる

<!--
標準化を理想化しない。民主的であろうとする試みであり、完成形ではない。
公開リポジトリでの意見提出は、会員でなくても可能な場合が多い。
アジア太平洋からの参加はまだ少ない。
-->

---

<!-- _class: share seq -->
<!-- _backgroundImage: url('assets/avatar-idea.jxl') -->
<!-- _backgroundSize: 180px -->
<!-- _backgroundPosition: right 60px bottom 40px -->
<!-- _backgroundRepeat: no-repeat -->

# 討議：安全のために、自由を制限すべきか

題材：政府による、暗号化された通信の内容の開示要求

1. 2人1組で立場を選ぶ：市民、捜査機関、通信事業者、内部告発者
1. その立場で得るものと失うもの（3分）
1. 立場を交換して、判断が変わるか（2分）
1. 全体で共有（3分）

<!--
賛否を決めることが目的ではない。同じ技術の評価が、立場によって変わることを体験する。
参加者個人や自国政府の見解を求めない。割り当てられた立場としての発言。
行政官に答えにくい場合の代替題材：アプリストアの開放。
結論は出さず、問いを残して啓蒙へ。
-->

---

<!-- _class: part -->
<!-- _backgroundImage: url('assets/avatar-think.jxl') -->
<!-- _backgroundSize: 250px -->
<!-- _backgroundPosition: right 90px center -->
<!-- _backgroundRepeat: no-repeat -->

PART 2

# 啓蒙

## 人間の注意力に頼らない認証

---

<!-- _class: compare late-note -->

# フィッシングは減っていない

| 時期         | 観測されたフィッシング攻撃       |
| ------------ | -------------------------------- |
| 2026年1〜3月 | 971,181件                        |
| 2026年4〜6月 | **1,069,681件**（前期比10.1%増） |
| 2026年6月    | 425,808件                        |

増えているのは件数だけではない。手口がメールの外に広がっている

> 出典：APWG, Phishing Activity Trends Report, 2nd Quarter 2026（2026年8月）

<!--
APWG（Anti-Phishing Working Group）：フィッシング対策の国際的な業界団体。報告されたフィッシングサイトの数を四半期ごとに集計。
世界全体の件数ではなく、APWG と会員が観測した件数。
-->

---

<!-- _class: compare late-note -->

# 手口は、人間の目と耳を狙う

| 手口               | 経路       | 見分けにくい理由             |
| ------------------ | ---------- | ---------------------------- |
| ディープフェイク   | ビデオ会議 | 上司の顔と声を合成する       |
| ビッシング         | 電話       | ヘルプデスクや取引先を名乗る |
| クイッシング       | QR コード  | 読み取るまで URL が見えない  |
| 似た文字のドメイン | Web        | 見た目が正規のドメインと同じ |

どれも、人間が「本物らしさ」で判断するところを突く

> クイッシング：2026年1〜3月に146%増（Microsoft の観測）。ビッシングは2025年の侵入経路で2位（Mandiant）

<!--
ビッシング（vishing）：voice phishing。クイッシング（quishing）：QR code phishing。
QR コードはメールのフィルターを通りやすく、読み取りはスマートフォンで行うため、会社の端末の保護の外に出る。
数値は各社の顧客環境での観測。世界全体の件数ではない。
脅威の大きさは、特定の対策の有効性を示さない。対策を選ぶ前に、どの攻撃をどの段階で防ぐかを確かめる。
-->

---

<!-- _class: seq late-note -->

# 顔と声で、疑いが晴れてしまった

![w:1080 偽の CFO からの連絡を従業員は疑ったが、CFO と同僚を合成したビデオ会議で疑念が解け、15回、5口座に約2,560万米ドルを送金した](assets/diagrams/arup.svg)

本人の注意不足だけを責めても、次の被害は防げない

> 2024年1月、香港の英国系設計会社の事例。出典：Fortune、Dezeen（2024年5月17日）

<!--
従業員は最初の連絡をフィッシングと疑っていた。疑念を解いたのが、ビデオ会議の顔と声。
重要な注意：この事件はパスキーでは防げない。従業員本人による送金。
ここでの論点は「顔と声による本人確認」の限界。射程の議論は後のスライドで回収。
-->

---

<!-- _class: seq late-note -->

# 侵入の入口は、メールより電話

![w:1000 初期侵入経路の割合。脆弱性の悪用32%、音声フィッシング11%、侵害済み環境の転用10%、メールフィッシング6%](assets/diagrams/mtrends.svg)

典型例：ヘルプデスクに電話して、多要素認証の再設定を頼む

> 出典：Mandiant, M-Trends 2026。2025年、世界。上位の抜粋で、合計は100%にならない

<!--
音声フィッシングが2位。メールフィッシングを上回る。
再設定の手続きが攻撃の入口になる。後半の「復旧」の話につながる。
-->

---

<!-- _class: share seq -->

# 演習：Apple のサイトはどれか

正規のドメインは `apple.com`

1. `https://support.apple.com`
1. `https://apple-support.example`
1. `https://apple.com.account.example`
1. `https://аррӏө.com`

> 1人で1分、隣の人と2分

<!--
4番は、冒頭の「信頼できるサイトはどちらか」の B と同じドメイン。全5文字がキリル文字。
2番と3番の .example は文書用の予約ドメイン。
4番は実在するドメイン。参加者にアクセスさせない。会場での実演も行わない。
-->

---

<!-- _class: compare punch -->

# 人間には難しく、機械には簡単

| URL                         | 判定     | 理由                             |
| --------------------------- | -------- | -------------------------------- |
| `support.apple.com`         | **正規** | `apple.com` のサブドメイン       |
| `apple-support.example`     | 偽       | 別のドメイン                     |
| `apple.com.account.example` | 偽       | `account.example` のサブドメイン |
| `аррӏө.com`                 | 偽       | 全文字がキリル文字               |

文字列の完全な照合は、機械に任せる

<!--
正解者数を挙手で確認。
疲れているときや、小さな画面では、さらに難しい。
結論：人間に毎回この判別を求める設計の側に問題。
-->

---

<!-- _class: seq late-note -->

# 1文字の置き換えで、ブラウザーの検査を通る

![w:1000 正規の apple.com はラテン文字、偽の аррӏө.com はキリル文字。コードポイントは違うが、見た目は同じ](assets/diagrams/homograph.svg)

`аррӏе.com` は2017年から Punycode で表示される。`аррӏө.com` は Chrome 154 でそのまま表示された

> 出典：Have I Been Squatted, Turning IDN edge cases into typosquats（2026年10月）

<!--
IDN：国際化ドメイン名（Internationalized Domain Name）。xn-- で始まる表記は Punycode。
Chrome は、全文字がラテン文字に似たキリル文字の一覧に含まれる場合、Punycode で表示。
「ө」（U+04E9）は一覧にないため、1文字の置き換えで検査を通過。有効な証明書もある。
Chrome の扱いは版によって変わる。1月25日の直前に、最新版での表示を確認する。
IDN 自体は、自国の文字でドメイン名を使うための正当な仕組み。キリル文字などの利用者に不利益を与えない対策が必要。
-->

---

<!-- _class: seq punch -->

# 多要素認証でも、入力先を誤れば破られる

![w:1060 利用者が偽サイトにパスワードと OTP を入力し、攻撃者がそれを有効期限内に正規サイトへ中継してログインする](assets/diagrams/otp-relay.svg)

パスワード、SMS、OTP には、フィッシング耐性がない

<!--
図は説明用の想定であり、аррӏө.com による攻撃の事例ではない。分類の出典：NIST SP 800-63B-4（2025年）。
OTP：ワンタイムパスワード。SMS、認証アプリのどちらも同じ弱点。
有効期限が30秒でも、自動化された中継には十分な長さ。
OTP が無意味という主張ではない。漏えいしたパスワードの使い回しには有効。
-->

---

<!-- _class: compare late-note -->

# パスワードマネージャは、すでに解いていた

| 問題     | 人間が管理       | パスワードマネージャ   |
| -------- | ---------------- | ---------------------- |
| 強度     | 覚えやすい文字列 | 長い乱数               |
| 使い回し | 起きやすい       | サイトごとに別の値     |
| 偽サイト | 目で見分ける     | **ドメインを照合する** |

残る弱点：手で貼り付ければ回避できる。サービスの側から使わせることもできない

> NIST SP 800-63B-4：検証者は、パスワードマネージャと自動入力の利用を許可しなければならない（SHALL）

<!--
自動入力が動かないこと自体が、偽サイトの警告。しかし利用者は「不具合」と解釈し、手で貼り付ける場合がある。
サイト側が貼り付けや自動入力を妨げてきた歴史もある。
NIST は定期的なパスワード変更と、文字種の組み合わせの要求も禁止している。
義務づけられるのは「許可」まで。利用者に「使わせる」手段はない。
参加者への質問：自国の政府サイトの規則はどうなっているか。
-->

---

<!-- _class: compare punch -->

# パスキーは、照合を「強制」できる

| 性質               | 手入力 | パスワードマネージャ | パスキー               |
| ------------------ | ------ | -------------------- | ---------------------- |
| サイトごとに別の値 | 任意   | 推奨                 | **必須**               |
| 十分な強度         | 任意   | 推奨                 | **必須**               |
| ドメインの照合     | 目視   | 自動、回避できる     | **自動、回避できない** |
| サーバー側の秘密   | あり   | あり                 | **なし**               |

本物のサイトかどうかの確認を、仕様が強制する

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

照合するのは人間ではなく、ブラウザー

> 仕様：W3C Web Authentication。簡略化した図。実際の照合の単位は RP ID

<!--
利用者が偽サイトを本物と信じても、偽サイト用のパスキーは存在しない。
だまされないことではなく、だまされても渡せないことによる防御。
公開鍵暗号の仕組みは、後半のハンズオンで説明。
-->

---

<!-- _class: compare late-note -->

# 同期型パスキーは、二要素か

| 観点               | 端末固定型          | 同期型                       |
| ------------------ | ------------------- | ---------------------------- |
| 秘密鍵の場所       | 一つの端末の中      | 同期サービス経由で複数の端末 |
| 「所有」の対象     | 端末                | 端末と、同期用アカウント     |
| 端末をなくしたとき | 再登録              | 同期先から復元               |
| NIST の保証レベル  | 条件を満たせば AAL3 | AAL2 まで                    |

移行しやすさと引き換えに、「所有」の前提が変わった

> 論点の出典：Jxck（2025年4月）。保証レベル：NIST SP 800-63B-4

<!--
AAL：Authenticator Assurance Level。AAL3 が最も高い。
同期型は利便性で普及を進めた一方、秘密鍵が端末から出ないという従来の前提を変えた。
二要素と呼べるかには議論がある。要素の数だけでなく、防げる攻撃で評価する。
-->

---

<!-- _class: compare punch -->

# 端末をなくしたら、どう戻るか

| 方式           | 戻り方                 | 新しい弱点                 |
| -------------- | ---------------------- | -------------------------- |
| 同期型         | 同期用アカウントで復元 | 同期用アカウントの乗っ取り |
| 端末固定型     | 予備の認証器、別の端末 | 予備を用意していない利用者 |
| サービスの窓口 | 本人確認をやり直す     | ヘルプデスクへのなりすまし |

ログインが強くなるほど、攻撃は復旧の手続きに移る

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

# パスキーが防げるもの、防げないもの

| 攻撃                       | 効果       | 理由                   |
| -------------------------- | ---------- | ---------------------- |
| 偽サイトでの詐取           | **防げる** | ドメインの照合         |
| 漏えいパスワードの使い回し | **防げる** | 共有する秘密がない     |
| ログイン後の Cookie の窃取 | 対象外     | 認証の後の攻撃         |
| ヘルプデスクへのなりすまし | 対象外     | 再設定の手続きへの攻撃 |
| 偽の上司による送金指示     | 対象外     | 本人による正規の操作   |

> 防げるのは、パスキーだけでログインする場合。パスワードや SMS を残すと、攻撃者は弱い方を選ぶ

<!--
ディープフェイクの事例は「偽の上司による送金指示」に該当。
必要な対策は、別経路での確認、複数人による承認、送金限度額など。
偽情報や発信者の確認は、後半のディスカッションの主題。
-->

---

<!-- _class: seq late-note -->

# 利用中のパスキーは、推計70億

![w:960 パスキーの推計は2026年5月に50億、10月に70億](assets/diagrams/passkeys.svg)

> 出典：FIDO アライアンスの推計（2026年5月、10月発表）。パスキーの個数で、利用者数ではない

<!--
1人が複数のサービスで登録するため、個数は利用者数を上回る。
10月発表の調査対象は15の主要サービス。成功したログインの3分の1超がパスキー。
-->

---

<!-- _class: compare late-note -->

# 知られているが、置き換わってはいない

| 対象   | 指標                                   | 割合     |
| ------ | -------------------------------------- | -------- |
| 消費者 | パスキーを知っている                   | 90%      |
| 消費者 | 一つ以上のアカウントで有効にした       | 75%      |
| 企業   | 日常のログインに、耐性のない方式を使う | **57%**  |
| 企業   | 導入が遅れた理由：旧システムとの互換性 | 38%      |
| 企業   | 導入が遅れた理由：予算、復旧           | 35%、33% |

課題は、認知から利用へ、導入からパスワードの廃止へ移った

> 出典：FIDO Alliance, State of Passkeys 2026。10か国の消費者11,000人、企業の意思決定者1,400人

<!--
導入が遅れた理由の割合（38%、35%、33%）は、報告書を紹介した記事に基づく。報告書の表との照合が必要。
調査対象の10か国に、参加者の国の多くは含まれない可能性。
普及率は、自国に適しているかの根拠にはならない。
-->

---

<!-- _class: compare late-note -->

# アジア太平洋の公共分野の動き

| 国             | 動き                                                                                   |
| -------------- | -------------------------------------------------------------------------------------- |
| オーストラリア | myGov で提供（2024年6月〜）。利用者が任意でパスワードを無効にできる。20万人超          |
| シンガポール   | Singpass で提供（2026年7月〜、iPhone から）                                            |
| フィリピン     | 中央銀行が、高リスクの取引で SMS の OTP からの移行を要求（期限：2026年6月）            |
| インド         | 準備銀行が、デジタル決済の認証規則を改定（2026年4月適用）。SMS の OTP は禁止していない |

任意の追加から規制による要求まで、国ごとに違う

> 出典：itnews、GovTech Singapore、HID、Authsignal。フィリピンとインドは事業者による紹介に基づく

<!--
オーストラリアは「パスワードの廃止」ではない。利用者が自分で無効にする方式。
シンガポールは端末固定型を採用。クラウド同期のリスクを避ける判断。
参加者に該当国の出身者がいる場合、補足と訂正を依頼。
-->

---

<!-- _class: compare punch -->

# ハンズオンで、3つの方式を順に試す

| 段階 | 設定するもの           | 試した後に考えるリスク         |
| ---- | ---------------------- | ------------------------------ |
| 1    | パスワード             | 漏えい、使い回し、フィッシング |
| 2    | 多要素認証（SMS、OTP） | SIM スワップ、OTP の中継       |
| 3    | パスキー               | 端末をなくしたときの復旧       |

自分のスマートフォンで、確かめる役割が移るのを体験する

<!--
休憩の後、スマートフォンでデモサイトの QR コードを読み取って始める。
デモサイトは架空のサービス。実在のアカウントは使わない。
SIM スワップ：携帯電話事業者をだまして、他人の電話番号の SIM を再発行させる攻撃。
-->

---

<!-- _class: seq -->

# 理念と啓蒙のまとめ

1. 通信の安全、相手への信頼、利用者の安心は別のもの
1. 安全の評価は、誰を何から守るかで変わる
1. パスキーは、サイトの真偽の確認を人間から機械へ移す
1. 移した先への依存と、復旧と、ログインの外側の問題は残る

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

> 後半：パスキーの設定と、制度の信頼についての討議

---

<!-- _class: refs -->

# 参考文献

- Chromium Blog, [An Update on the Lock Icon](https://blog.chromium.org/2023/05/an-update-on-lock-icon.html), 2023
- Jxck, [Web における Security, Safety, Trust の相対性](https://blog.jxck.io/entries/2025-04-03/security-safety-trust.html), 2025
- ISO/IEC Guide 51:2014, Safety aspects: Guidelines for their inclusion in standards
- 山岸俊男『信頼の構造：こころと社会の進化ゲーム』東京大学出版会、1998年
- 公正取引委員会, [スマホソフトウェア競争促進法](https://www.jftc.go.jp/msca/)
- IETF, [RFC 7282, On Consensus and Humming in the IETF](https://www.rfc-editor.org/rfc/rfc7282.html), 2014
- IAB, [RFC 8890, The Internet is for End Users](https://www.rfc-editor.org/rfc/rfc8890.html), 2020
- W3C, [Process Document](https://www.w3.org/policies/process/), 2025
- W3C, [Web Authentication](https://www.w3.org/TR/webauthn-3/)
- NIST, [SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html), 2025

---

<!-- _class: refs -->

# 参考文献（続き）

- APWG, [Phishing Activity Trends Report, 2nd Quarter 2026](https://docs.apwg.org/reports/apwg_trends_report_q2_2026.pdf), 2026
- TechRadar, [QR code phishing surges 146 percent](https://www.techradar.com/pro/security/qr-code-phishing-surges-146-percent-as-microsoft-detects-and-analyzes-8-3-billion-phishing-threats-in-q1-2026-attackers-are-changing-tactics-to-bypass-security), 2026
- Fortune, [Arup deepfake fraud](https://fortune.com/europe/2024/05/17/arup-deepfake-fraud-scam-victim-hong-kong-25-million-cfo/), 2024
- Mandiant, [M-Trends 2026](https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026)
- Have I Been Squatted, [Turning IDN edge cases into typosquats](https://haveibeensquatted.com/blog/turning-idn-edge-cases-into-typosquats), 2026
- FIDO Alliance, [State of Passkeys 2026](https://fidoalliance.org/the-state-of-passkeys-2026/)
- FIDO Alliance, [7 billion passkeys and counting](https://fidoalliance.org/7-billion-passkeys-and-counting-the-next-chapter-of-passwordless-authentication/), 2026
- itnews, [myGov](https://www.itnews.com.au/news/over-200000-mygov-users-disable-passwords-in-passkey-shift-615664)
- GovTech Singapore, [Singpass](https://www.tech.gov.sg/media/singpass-launches-passkeys-a-safer-login-method/)
- HID, [フィリピン中央銀行の規則](https://fidoalliance.org/back-end-news-hid-offers-passwordless-authentication-to-support-bsp-compliance/)
- Authsignal, [インド準備銀行の規則](https://authsignal.com/blog/articles/passwordless-authentication-in-2025-the-year-passkeys-went-mainstream)

---

## フィードバック

[このスライドを編集する](https://github.com/kou029w/intro-to-web-trust/edit/main/README.md) / [問題を報告する](https://github.com/kou029w/intro-to-web-trust/issues/new)

<script type="module">
document.querySelectorAll("a").forEach(function (a) {
  Object.assign(a, {
    target: "_blank",
    rel: "noreferrer",
  });
});
</script>
