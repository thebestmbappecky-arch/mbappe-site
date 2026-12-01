/* =============================================================
 * data.js — 全站静态数据 + 四语文案
 * 语言：简体中文（zh-CN）/ 繁體中文（zh-TW）/ English（en）/ Français（fr）
 * 章节：01 人物 / 02 生涯 / 03 赛季 / 04 国家队 / 05 技术
 *      06 数据 / 07 名场面 / 08 姆总 / 09 精神 / 10 态度
 * 说明：2015–2024 的履历按公开报道整理；2025/26 的数字沿用站内统一口径。
 * ============================================================= */
(function (global) {
  'use strict';

  var LANGS = [
    { code: 'zh-CN', short: '简', htmlLang: 'zh-CN', label: '简体中文' },
    { code: 'zh-TW', short: '繁', htmlLang: 'zh-TW', label: '繁體中文' },
    { code: 'en', short: 'EN', htmlLang: 'en', label: 'English' },
    { code: 'fr', short: 'FR', htmlLang: 'fr', label: 'Français' }
  ];

  /* T(简体, 繁體, English, Français) —— 每段文案四语并列，改文案只用改这里 */
  function T(cn, tw, en, fr) {
    return { cn: cn, tw: tw, en: en, fr: fr };
  }

  var DATA = {
    /* =========================================================
     * 界面文案
     * ========================================================= */
    ui: {
      'meta.title': T(
        'Kylian · 姆巴佩球迷站 | 从邦迪到伯纳乌',
        'Kylian · 姆巴佩球迷站 | 從邦迪到伯納烏',
        'Kylian · Mbappé fan site | From Bondy to the Bernabéu',
        'Kylian · Site de supporters de Mbappé | De Bondy au Bernabéu'
      ),
      'meta.desc': T(
        '姆巴佩球迷个人主页：人生档案、逐赛季履历、国家队战史、2018 世界杯专题、2026 数据与球迷态度墙。非官方页面。',
        '姆巴佩球迷個人主頁：人生檔案、逐賽季履歷、國家隊戰史、2018 世界盃專題、2026 數據與球迷態度牆。非官方頁面。',
        'A personal Mbappé fan page: biography, season by season, France career, the 2018 World Cup story, 2026 numbers and a fan wall. Unofficial.',
        'Page de supporter consacrée à Mbappé : biographie, saison par saison, parcours en Bleu, le Mondial 2018, chiffres 2026 et mur des avis. Non officielle.'
      ),
      'a11y.skip': T('跳到主要内容', '跳到主要內容', 'Skip to main content', 'Aller au contenu principal'),
      'a11y.noScript': T(
        '现在可以阅读简体中文正文。开启 JavaScript 后可以切换语言、折叠章节和使用态度墙。',
        '現在可以閱讀簡體中文正文。啟用 JavaScript 後可以切換語言、收合章節和使用態度牆。',
        'The full text is available in Simplified Chinese. Turn on JavaScript to change language, collapse chapters and use the fan wall.',
        'Le texte intégral est disponible en chinois simplifié. Activez JavaScript pour changer de langue, replier les chapitres et utiliser le mur des avis.'
      ),
      'brand.sub': T('· 姆巴佩球迷站', '· 姆巴佩球迷站', '· Mbappé fan site', '· fans de Mbappé'),
      'brand.label': T('Kylian · 姆巴佩球迷站', 'Kylian · 姆巴佩球迷網站', 'Kylian · Mbappé fan site', 'Kylian · Site de supporters de Mbappé'),
      'nav.label': T('主要导航', '主要導覽', 'Main navigation', 'Navigation principale'),
      'nav.profile': T('人物', '人物', 'Person', 'Personnage'),
      'nav.career': T('生涯', '生涯', 'Career', 'Carrière'),
      'nav.seasons': T('赛季', '賽季', 'Seasons', 'Saisons'),
      'nav.national': T('国家队', '國家隊', 'France', 'Bleus'),
      'nav.data': T('数据', '數據', 'Stats', 'Chiffres'),
      'nav.moments': T('名场面', '名場面', 'Moments', 'Moments'),
      'nav.wall': T('态度墙', '態度牆', 'Fan wall', 'Mur des avis'),
      'nav.talk': T('留言', '留言', 'Comments', 'Commentaires'),
      'nav.open': T('打开菜单', '開啟選單', 'Open menu', 'Ouvrir le menu'),
      'nav.close': T('关闭菜单', '關閉選單', 'Close menu', 'Fermer le menu'),
      'lang.label': T('语言', '語言', 'Language', 'Langue'),

      'hero.kicker': T('非官方 · 球迷个人站', '非官方 · 球迷個人站', 'Unofficial · made by a fan', 'Non officiel · fait par un fan'),
      'hero.slogan': T('三座金靴，一种执念', '三座金靴，一種執念', 'Three Golden Boots, one obsession', 'Trois Souliers d’Or, une obsession'),
      'hero.lead': T('22 球 · 世界杯历史第一', '22 球 · 世界盃歷史第一', '22 goals · all-time World Cup record', '22 buts · record absolu en Coupe du monde'),
      'hero.numLabel': T('号码', '號碼', 'Number', 'Numéro'),
      'hero.posLabel': T('位置', '位置', 'Position', 'Poste'),
      'hero.clubLabel': T('俱乐部', '俱樂部', 'Club', 'Club'),
      'hero.nationLabel': T('国籍', '國籍', 'Nation', 'Nationalité'),
      'hero.pos': T('前锋', '前鋒', 'Forward', 'Attaquant'),
      'hero.club': T('皇家马德里', '皇家馬德里', 'Real Madrid', 'Real Madrid'),
      'hero.nation': T('法国', '法國', 'France', 'France'),
      'hero.cta': T('从头看起', '從頭看起', 'Start from the top', 'Commencer'),

      'numbers.clubLabel': T('俱乐部', '俱樂部', 'Club', 'Club'),
      'numbers.nationalLabel': T('国家队', '國家隊', 'National', 'Équipe de France'),
      'numbers.clubAria': T('俱乐部号码 {n}', '俱樂部背號 {n}', 'Club shirt number {n}', 'Numéro {n} en club'),
      'numbers.nationalAria': T('国家队号码 {n}', '國家隊背號 {n}', 'National team shirt number {n}', 'Numéro {n} en équipe de France'),
      'numbers.clubTrack': T('俱乐部号码', '俱樂部背號', 'Club shirt numbers', 'Numéros en club'),
      'numbers.nationalTrack': T('国家队号码', '國家隊背號', 'National team shirt number', 'Numéro en équipe de France'),

      'index.eyebrow': T('目录', '目錄', 'Contents', 'Sommaire'),
      'index.title': T('十章，一个人', '十章，一個人', 'Ten chapters, one player', 'Dix chapitres, un joueur'),
      'index.desc': T('想先看哪一段，就点哪一段。', '想先看哪一段，就點哪一段。', 'Jump straight to the part you want.', 'Allez directement à ce qui vous intéresse.'),
      'chapter.openAll': T('全部展开', '全部展開', 'Expand all', 'Tout déplier'),
      'chapter.closeAll': T('全部收起', '全部收合', 'Collapse all', 'Tout replier'),

      'profile.eyebrow': T('01 · 人物', '01 · 人物', '01 · The person', '01 · Le personnage'),
      'profile.title': T('从邦迪到伯纳乌', '從邦迪到伯納烏', 'From Bondy to the Bernabéu', 'De Bondy au Bernabéu'),
      'profile.desc': T('一个人最先被记住的往往不是球技，是来路。', '一個人最先被記住的往往不是球技，是來路。', 'What you remember first is usually the road, not the skill.', 'Ce qu’on retient d’abord, c’est le chemin, pas la technique.'),
      'profile.factsTitle': T('档案', '檔案', 'Fact file', 'Fiche'),
      'profile.familyTitle': T('一家人', '一家人', 'One family, one team', 'Une famille, une équipe'),
      'profile.familyDesc': T('他的团队基本就是家人。', '他的團隊基本就是家人。', 'His team is basically his family.', 'Son équipe, c’est sa famille.'),
      'profile.earlyTitle': T('在邦迪的那些年', '在邦迪的那些年', 'The Bondy years', 'Les années Bondy'),
      'profile.earlyDesc': T('六个节点，从四岁到十六岁。', '六個節點，從四歲到十六歲。', 'Six stops, from four to sixteen.', 'Six étapes, de quatre à seize ans.'),
      'profile.idolTitle': T('偶像', '偶像', 'Idol', 'Idole'),
      'profile.lifeTitle': T('场外', '場外', 'Off the pitch', 'Hors du terrain'),
      'profile.lifeDesc': T('球迷爱聊的是这些。', '球迷愛聊的是這些。', 'The bits fans actually talk about.', 'Ce dont parlent vraiment les fans.'),
      'profile.notesTitle': T('球迷考据 · 吃和性格', '球迷考據 · 吃和性格', 'Fan notes · food and character', 'Notes · le goût et le caractère'),

      'career.eyebrow': T('02 · 生涯', '02 · 生涯', '02 · Career', '02 · Carrière'),
      'career.title': T('三座城市，三种身份', '三座城市，三種身份', 'Three cities, three versions', 'Trois villes, trois versions'),
      'career.desc': T('摩纳哥是起点，巴黎是七年，马德里是现在。', '摩納哥是起點，巴黎是七年，馬德里是現在。', 'Monaco was the start, Paris was seven years, Madrid is now.', 'Monaco le départ, Paris sept ans, Madrid aujourd’hui.'),
      'career.numbersTitle': T('号码怎么变的', '號碼怎麼變的', 'How the number changed', 'L’histoire du numéro'),
      'career.now': T('现在', '現在', 'Now', 'Aujourd’hui'),

      'seasons.eyebrow': T('03 · 赛季', '03 · 賽季', '03 · Seasons', '03 · Saisons'),
      'seasons.title': T('一年一张脸', '一年一張臉', 'A different face every year', 'Un visage par saison'),
      'seasons.desc': T('十一个赛季，从替补少年到三座金靴。', '十一個賽季，從替補少年到三座金靴。', 'Eleven seasons, from teenage sub to three Golden Boots.', 'Onze saisons, du remplaçant aux trois Souliers d’Or.'),
      'seasons.matchLabel': T('关键战役', '關鍵戰役', 'Key match', 'Match clé'),
      'seasons.ageLabel': T('岁', '歲', 'yrs', 'ans'),

      'national.eyebrow': T('04 · 国家队', '04 · 國家隊', '04 · France', '04 · Les Bleus'),
      'national.title': T('蓝色球衣的十年', '藍色球衣的十年', 'Ten years in blue', 'Dix ans en bleu'),
      'national.desc': T('从 2017 年 3 月的第一场，到 2026 年的第 22 个世界杯进球。', '從 2017 年 3 月的第一場，到 2026 年的第 22 個世界盃進球。', 'From the first cap in March 2017 to the 22nd World Cup goal in 2026.', 'De la première sélection en mars 2017 au 22e but en Coupe du monde.'),
      'national.factsTitle': T('国家队档案', '國家隊檔案', 'France file', 'Fiche Bleus'),
      'national.listTitle': T('大赛履历', '大賽履歷', 'Tournament record', 'Les grands tournois'),
      'national.cupTitle': T('19 岁，把世界杯踢成自己的', '19 歲，把世界盃踢成自己的', 'Nineteen, and the World Cup was his', 'À dix-neuf ans, sa Coupe du monde'),
      'national.cupDesc': T('七场，四球，最佳年轻球员。', '七場，四球，最佳年輕球員。', 'Seven games, four goals, Best Young Player.', 'Sept matches, quatre buts, meilleur jeune.'),
      'national.powerTitle': T('统治力在哪', '統治力在哪', 'Where the dominance was', 'Où était la domination'),
      'national.pathTitle': T('七场之路', '七場之路', 'The seven games', 'Les sept matches'),

      'spirit.eyebrow': T('09 · 精神', '09 · 精神', '09 · Spirit', '09 · L’esprit'),
      'spirit.title': T('姆巴佩精神', '姆巴佩精神', 'The Mbappé way', 'L’esprit Mbappé'),
      'spirit.desc': T('把履历拆开，反复出现的其实只有五件事。', '把履歷拆開，反覆出現的其實只有五件事。', 'Strip the CV away and five things keep repeating.', 'Retirez le palmarès : il reste cinq choses.'),

      'stats.eyebrow': T('06 · 数据', '06 · 數據', '06 · Numbers', '06 · Chiffres'),
      'stats.title': T('2026 的六个数字', '2026 的六個數字', 'Six numbers from 2026', 'Six chiffres de 2026'),
      'stats.desc': T('六项指标，一年之内全部拉满。', '六項指標，一年之內全部拉滿。', 'Six numbers, one calendar year.', 'Six chiffres, une seule année civile.'),
      'honors.eyebrow': T('生涯', '生涯', 'Career', 'Carrière'),
      'honors.title': T('生涯主要荣誉', '生涯主要榮譽', 'Major honours', 'Palmarès'),
      'honors.desc': T('国家队与俱乐部，一共十六座。', '國家隊與俱樂部，一共十六座。', 'Sixteen trophies, club and country.', 'Seize trophées, en club et en sélection.'),
      'honors.unit': T('座', '座', 'trophies', 'trophées'),
      'honors.open': T('展开明细', '展開明細', 'Show details', 'Voir le détail'),
      'honors.close': T('收起明细', '收起明細', 'Hide details', 'Masquer le détail'),
      'honors.notesTitle': T('注解 · 这些奖杯的分量', '注解 · 這些獎盃的分量', 'Notes · what these trophies weigh', 'Notes · ce que pèsent ces trophées'),
      'honors.notesLead': T('正文只放数字，解释单独放在这里。', '正文只放數字，解釋單獨放在這裡。', 'Numbers up top; the explaining happens down here.', 'Les chiffres en haut, les explications ici.'),
      'honors.caliber': T('统计口径来自公开报道，不同来源可能略有出入。', '統計口徑來自公開報導，不同來源可能略有出入。', 'Figures follow public reports; different sources may differ slightly.', 'Chiffres issus de sources publiques ; les décomptes peuvent varier.'),

      'skills.eyebrow': T('05 · 技术', '05 · 技術', '05 · Skills', '05 · Profil'),
      'skills.title': T('速度之外', '速度之外', 'Beyond the speed', 'Au-delà de la vitesse'),
      'skills.desc': T('满分 100，球迷视角的主观评估。', '滿分 100，球迷視角的主觀評估。', 'Out of 100 — a fan’s subjective read.', 'Sur 100, une évaluation subjective de supporter.'),
      'skills.chartLabel': T('能力值', '能力值', 'Rating', 'Note'),
      'skills.chartAlt': T('姆巴佩六项技术能力雷达图', '姆巴佩六項技術能力雷達圖', 'Radar chart of six Mbappé skills', 'Radar des six qualités de Mbappé'),
      'skills.p1': T(
        '2022 世界杯已经展示头球、抢点、凌空抽射；2026 世界杯助攻数超过上一届，正在从终结者向团队核心进化。',
        '2022 世界盃已經展示頭球、搶點、凌空抽射；2026 世界盃助攻數超過上一屆，正在從終結者向團隊核心進化。',
        'The 2022 World Cup already showed the headers, the poacher’s finishes, the volleys. In 2026 his assist count passed the previous edition — he is moving from finisher to hub.',
        'Le Mondial 2022 avait déjà montré les têtes, les buts de renard, les reprises de volée. En 2026, ses passes décisives dépassent l’édition précédente : il passe de finisseur à point d’appui.'
      ),
      'skills.p2': T(
        '他早已不是只会跑得快的前锋，速度是标签，但不是全部。',
        '他早已不是只會跑得快的前鋒，速度是標籤，但不是全部。',
        'He is no longer merely a fast forward. Speed is the label, not the whole story.',
        'Il n’est plus seulement un attaquant rapide. La vitesse est une étiquette, pas toute l’histoire.'
      ),
      'skills.notesTitle': T('注解', '註解', 'Note', 'Note'),
      'skills.note': T(
        '以上数值不是官方数据，是本站的主观打分，只用来横向感受强项和弱项。',
        '以上數值不是官方數據，是本站的主觀打分，只用來橫向感受強項和弱項。',
        'These numbers are not official data — they are the site’s own ratings, useful only for comparing strengths.',
        'Ces notes ne sont pas des données officielles : des appréciations du site, utiles seulement pour comparer les points forts.'
      ),
      'skills.fallback': T(
        '图表库没有加载成功，已自动切换成数值条。',
        '圖表庫沒有載入成功，已自動切換成數值條。',
        'The chart library did not load — showing plain bars instead.',
        'La bibliothèque de graphiques n’a pas chargé — affichage en barres.'
      ),

      'moments.eyebrow': T('07 · 名场面', '07 · 名場面', '07 · Moments', '07 · Moments'),
      'moments.title': T('六个瞬间', '六個瞬間', 'Six moments', 'Six instants'),
      'moments.desc': T('不按年份排，按记忆的深浅排。', '不按年份排，按記憶的深淺排。', 'Not by year — by how deep they cut.', 'Pas par année, mais par ce qu’ils laissent.'),
      'moments.noteLabel': T('注解', '註解', 'Note', 'Note'),

      'culture.eyebrow': T('08 · 姆总', '08 · 姆總', '08 · Mu Zong', '08 · Mu Zong'),
      'culture.title': T('关于「姆总」，球迷在聊什么', '關於「姆總」，球迷在聊什麼', 'What fans mean by “Mu Zong”', 'Ce que les fans appellent « Mu Zong »'),
      'culture.desc': T('轻松一点，别上纲上线。', '輕鬆一點，別上綱上線。', 'Light talk, no tribalism.', 'On en parle sans se prendre au sérieux.'),
      'culture.notesTitle': T('注解 · 这个称呼', '註解 · 這個稱呼', 'Note · the nickname', 'Note · le surnom'),

      'wall.eyebrow': T('10 · 态度', '10 · 態度', '10 · Take', '10 · Avis'),
      'wall.title': T('留下你的态度', '留下你的態度', 'Leave your take', 'Laissez votre avis'),
      'wall.desc': T('四个里只能选一个；再点一次可以取消。', '四個裡只能選一個；再點一次可以取消。', 'Pick one; tap it again to undo.', 'Un seul choix ; appuyez à nouveau pour annuler.'),
      'wall.groupLabel': T('态度标签', '態度標籤', 'Fan statements', 'Prises de position'),
      'wall.counter': T('你是第 {n} 位留下态度的人', '你是第 {n} 位留下態度的人', 'You are visitor number {n} to leave a take', 'Vous êtes la {n}e personne à laisser un avis'),
      'wall.statusOn': T('已记下你的态度——再点一次可以取消。', '已記下你的態度——再點一次可以取消。', 'Saved — tap it again to undo.', 'Enregistré — appuyez à nouveau pour annuler.'),
      'wall.statusOff': T('还没选，四个里挑一个。', '還沒選，四個裡挑一個。', 'Nothing picked yet — choose one of four.', 'Rien de choisi — prenez-en un.'),

      'footer.disclaimer': T(
        '本站为球迷个人制作，非官方页面。数据整理自公开报道，仅供球迷交流。',
        '本站為球迷個人製作，非官方頁面。數據整理自公開報導，僅供球迷交流。',
        'A personal fan project, not an official page. Figures compiled from public reports, for fan discussion only.',
        'Projet personnel de supporter, page non officielle. Chiffres compilés à partir de sources publiques, pour discussion entre fans uniquement.'
      ),
      'footer.made': T('Made by a fan, for fans.', 'Made by a fan, for fans.', 'Made by a fan, for fans.', 'Made by a fan, for fans.'),
      'footer.back': T('回到顶部', '回到頂部', 'Back to top', 'Haut de page')
    },

    /* =========================================================
     * 章节索引
     * ========================================================= */
    index: [
      {
        n: '01', href: '#profile',
        count: T('{n} 条档案', '{n} 筆檔案', '{n} key facts', '{n} repères'),
        title: T('人物', '人物', 'The person', 'Le personnage'),
        desc: T('邦迪、父母、偶像，和第一双球鞋。', '邦迪、父母、偶像，和第一雙球鞋。', 'Bondy, his parents, his idol, his first boots.', 'Bondy, ses parents, son idole, ses premières crampons.')
      },
      {
        n: '02', href: '#career',
        count: T('{n} 家俱乐部', '{n} 家俱樂部', '{n} clubs', '{n} clubs'),
        title: T('生涯', '生涯', 'Career', 'Carrière'),
        desc: T('摩纳哥、巴黎、马德里，三件球衣。', '摩納哥、巴黎、馬德里，三件球衣。', 'Monaco, Paris, Madrid — three shirts.', 'Monaco, Paris, Madrid : trois maillots.')
      },
      {
        n: '03', href: '#seasons',
        count: T('{n} 个赛季', '{n} 個賽季', '{n} seasons', '{n} saisons'),
        title: T('赛季', '賽季', 'Seasons', 'Saisons'),
        desc: T('一年一张脸，十一年十一张。', '一年一張臉，十一年十一張。', 'Eleven seasons, eleven different faces.', 'Onze saisons, onze visages.')
      },
      {
        n: '04', href: '#national',
        count: T('{n} 届大赛', '{n} 屆大賽', '{n} tournaments', '{n} tournois'),
        title: T('国家队', '國家隊', 'France', 'Les Bleus'),
        desc: T('19 岁捧杯，24 岁戴袖标，还有 2018 那条路。', '19 歲捧盃，24 歲戴袖標，還有 2018 那條路。', 'The trophy at 19, the armband at 24, and the 2018 road.', 'Le trophée à 19 ans, le brassard à 24, et la route de 2018.')
      },
      {
        n: '05', href: '#skills',
        count: T('{n} 项能力', '{n} 項能力', '{n} skill ratings', '{n} notes techniques'),
        title: T('技术', '技術', 'Skills', 'Profil'),
        desc: T('速度是标签，之后才是别的东西。', '速度是標籤，之後才是別的東西。', 'Speed is the label; the rest came later.', 'La vitesse est l’étiquette ; le reste est venu après.')
      },
      {
        n: '06', href: '#stats',
        count: T('{n} 项数据', '{n} 項數據', '{n} stats', '{n} chiffres'),
        title: T('数据', '數據', 'Numbers', 'Chiffres'),
        desc: T('2026 的六项指标和十六座奖杯。', '2026 的六項指標和十六座獎盃。', 'Six 2026 numbers and sixteen trophies.', 'Six chiffres 2026 et seize trophées.')
      },
      {
        n: '07', href: '#moments',
        count: T('{n} 个瞬间', '{n} 個瞬間', '{n} moments', '{n} instants'),
        title: T('名场面', '名場面', 'Moments', 'Moments'),
        desc: T('六个瞬间，从 2018 到 2026。', '六個瞬間，從 2018 到 2026。', 'Six instants, 2018 to 2026.', 'Six instants, de 2018 à 2026.')
      },
      {
        n: '08', href: '#culture',
        count: T('{n} 个话题', '{n} 個話題', '{n} topics', '{n} sujets'),
        title: T('姆总', '姆總', 'Mu Zong', 'Mu Zong'),
        desc: T('球迷嘴里那个「姆总」是什么样。', '球迷嘴裡那個「姆總」是什麼樣。', 'Who fans mean when they say “Mu Zong”.', 'Qui les fans appellent « Mu Zong ».')
      },
      {
        n: '09', href: '#spirit',
        count: T('{n} 条原则', '{n} 條原則', '{n} principles', '{n} principes'),
        title: T('精神', '精神', 'Spirit', 'Esprit'),
        desc: T('去掉履历之后，还剩下什么。', '去掉履歷之後，還剩下什麼。', 'What is left once the CV is gone.', 'Ce qui reste quand on retire le palmarès.')
      },
      {
        n: '10', href: '#wall',
        count: T('{n} 个选项', '{n} 個選項', '{n} options', '{n} choix'),
        title: T('态度', '態度', 'Take', 'Avis'),
        desc: T('四个选项，选一个你自己的。', '四個選項，選一個你自己的。', 'Four options — pick yours.', 'Quatre options, choisissez la vôtre.')
      }
    ],

    /* =========================================================
     * 01 人物
     * ========================================================= */
    profile: {
      name: T('基利安·姆巴佩·洛坦', '基利安·姆巴佩·洛坦', 'Kylian Mbappé Lottin', 'Kylian Mbappé Lottin'),
      paragraphs: [
        T(
          '1998 年 12 月 20 日，他出生在巴黎东北郊的邦迪（Bondy），塞纳-圣但尼省——法国人习惯叫它「93 省」。离他家几公里就是法兰西大球场，1998 年 7 月法国队在那里捧起世界杯，而他五个月后才出生。',
          '1998 年 12 月 20 日，他出生在巴黎東北郊的邦迪（Bondy），塞納-聖但尼省——法國人習慣叫它「93 省」。離他家幾公里就是法蘭西大球場，1998 年 7 月法國隊在那裡捧起世界盃，而他五個月後才出生。',
          'He was born on 20 December 1998 in Bondy, on the north-eastern edge of Paris, in Seine-Saint-Denis — the “93” the French know by name. The Stade de France is a few kilometres away; France lifted the World Cup there in July 1998, five months before he arrived.',
          'Il est né le 20 décembre 1998 à Bondy, au nord-est de Paris, en Seine-Saint-Denis — le « 93 » que tout le monde connaît. Le Stade de France est à quelques kilomètres : la France y a soulevé la Coupe du monde en juillet 1998, cinq mois avant sa naissance.'
        ),
        T(
          '父亲维尔弗里德·姆巴佩（Wilfried Mbappé）是喀麦隆裔，在邦迪的 AS Bondy 当青训教练，也是他的第一个教练；母亲法伊扎·拉马里（Fayza Lamari）是阿尔及利亚卡比尔裔，打过职业手球，后来成了他的经纪人。哥哥吉雷斯·肯博·埃科科（Jirès Kembo Ekoko）是家里收养的孩子，也是职业球员；弟弟埃唐（Ethan）2006 年出生，同样走上了球场。',
          '父親維爾弗里德·姆巴佩（Wilfried Mbappé）是喀麥隆裔，在邦迪的 AS Bondy 當青訓教練，也是他的第一個教練；母親法伊扎·拉馬里（Fayza Lamari）是阿爾及利亞卡比爾裔，打過職業手球，後來成了他的經紀人。哥哥吉雷斯·肯博·埃科科（Jirès Kembo Ekoko）是家裡收養的孩子，也是職業球員；弟弟埃唐（Ethan）2006 年出生，同樣走上了球場。',
          'His father Wilfried, of Cameroonian descent, coached the youth teams at AS Bondy and was his first coach. His mother Fayza Lamari, of Algerian Kabyle descent, played professional handball and later became his agent. His elder brother Jirès Kembo Ekoko, adopted into the family, also went professional; his younger brother Ethan, born in 2006, plays too.',
          'Son père Wilfried, d’origine camerounaise, entraînait les jeunes de l’AS Bondy et fut son premier coach. Sa mère Fayza Lamari, d’origine kabyle, a joué au handball en professionnelle avant de devenir son agente. Son frère aîné Jirès Kembo Ekoko, adopté, est aussi devenu professionnel ; son petit frère Ethan, né en 2006, joue également.'
        ),
        T(
          '他的足球没有「开始」的那一天——父亲在带队，他就待在球场边，四岁在街上踢，客厅是第二个球场。他从小和比自己大几岁的孩子一起踢，这一点后来被反复提起：不怕对抗，大概是那时候练出来的。',
          '他的足球沒有「開始」的那一天——父親在帶隊，他就待在球場邊，四歲在街上踢，客廳是第二個球場。他從小和比自己大幾歲的孩子一起踢，這一點後來被反覆提起：不怕對抗，大概是那時候練出來的。',
          'There was never a day his football “started”: his father was coaching, so he was on the touchline, kicking a ball in the street at four, with the living room as the second pitch. He grew up playing against boys a few years older, and the fearlessness in duels probably dates from then.',
          'Son football n’a pas de « début » : son père entraînait, il était au bord du terrain, balle au pied dans la rue dès quatre ans, le salon servant de deuxième terrain. Il a grandi en jouant contre des garçons de quelques années de plus — son goût du duel vient sans doute de là.'
        )
      ],
      facts: [
        { label: T('全名', '全名', 'Full name', 'Nom complet'), value: T('基利安·姆巴佩·洛坦', '基利安·姆巴佩·洛坦', 'Kylian Mbappé Lottin', 'Kylian Mbappé Lottin') },
        { label: T('出生', '出生', 'Born', 'Naissance'), value: T('1998 年 12 月 20 日 · 邦迪', '1998 年 12 月 20 日 · 邦迪', '20 Dec 1998 · Bondy', '20 déc. 1998 · Bondy') },
        { label: T('国籍', '國籍', 'Nationality', 'Nationalité'), value: T('法国（喀麦隆、阿尔及利亚血统）', '法國（喀麥隆、阿爾及利亞血統）', 'France (Cameroonian and Algerian roots)', 'France (racines camerounaises et algériennes)') },
        { label: T('位置', '位置', 'Position', 'Poste'), value: T('前锋 · 中锋 / 左边锋', '前鋒 · 中鋒 / 左邊鋒', 'Forward · striker / left wing', 'Attaquant · axe / côté gauche') },
        { label: T('身高', '身高', 'Height', 'Taille'), value: T('178 cm', '178 cm', '178 cm', '178 cm') },
        { label: T('惯用脚', '慣用腳', 'Strong foot', 'Pied fort'), value: T('右脚', '右腳', 'Right', 'Droit') },
        { label: T('现效力', '現效力', 'Club', 'Club'), value: T('皇家马德里（2024 — ）', '皇家馬德里（2024 — ）', 'Real Madrid (2024 — )', 'Real Madrid (2024 — )') },
        { label: T('国家队', '國家隊', 'France', 'Les Bleus'), value: T('10 号 · 2023 年起队长', '10 號 · 2023 年起隊長', 'No. 10 · captain since 2023', 'N°10 · capitaine depuis 2023') }
      ],
      family: [
        {
          name: 'Wilfried Mbappé',
          role: T('父亲', '父親', 'Father', 'Père'),
          text: T('喀麦隆裔，AS Bondy 的青训教练，也是他的第一个教练。', '喀麥隆裔，AS Bondy 的青訓教練，也是他的第一個教練。', 'Of Cameroonian descent, youth coach at AS Bondy and his first coach.', 'D’origine camerounaise, éducateur à l’AS Bondy et son premier entraîneur.')
        },
        {
          name: 'Fayza Lamari',
          role: T('母亲', '母親', 'Mother', 'Mère'),
          text: T('阿尔及利亚卡比尔裔，前职业手球运动员，现在是他的经纪人。', '阿爾及利亞卡比爾裔，前職業手球運動員，現在是他的經紀人。', 'Of Algerian Kabyle descent, a former professional handball player, now his agent.', 'D’origine kabyle, ancienne handballeuse professionnelle, aujourd’hui son agente.')
        },
        {
          name: 'Jirès & Ethan',
          role: T('兄弟', '兄弟', 'Brothers', 'Frères'),
          text: T('哥哥吉雷斯是家里收养的孩子，也是职业球员；弟弟埃唐 2006 年出生，同样踢球。', '哥哥吉雷斯是家裡收養的孩子，也是職業球員；弟弟埃唐 2006 年出生，同樣踢球。', 'Elder brother Jirès, adopted into the family, also went pro; younger brother Ethan (2006) plays too.', 'Son frère aîné Jirès, adopté, est aussi professionnel ; son petit frère Ethan (2006) joue également.')
        }
      ],
      early: [
        {
          age: '0', year: '1998',
          text: T('出生在邦迪，巴黎东北郊的工人阶层市镇。', '出生在邦迪，巴黎東北郊的工人階層市鎮。', 'Born in Bondy, a working-class town on the north-east edge of Paris.', 'Naissance à Bondy, ville populaire du nord-est parisien.')
        },
        {
          age: '4', year: '2002',
          text: T('在父亲带队的 AS Bondy 场边开始踢球，客厅是第二个球场。', '在父親帶隊的 AS Bondy 場邊開始踢球，客廳是第二個球場。', 'Starts kicking a ball on the touchline of his father’s AS Bondy side; the living room is the second pitch.', 'Il tape ses premiers ballons au bord du terrain de l’AS Bondy que dirige son père ; le salon sert de deuxième terrain.')
        },
        {
          age: '12', year: '2011',
          text: T('进入克莱枫丹（INF Clairefontaine）国家青训学院。', '進入克萊楓丹（INF Clairefontaine）國家青訓學院。', 'Joins INF Clairefontaine, France’s national academy.', 'Il entre à l’INF Clairefontaine, le centre national français.')
        },
        {
          age: '13', year: '2012',
          text: T('去马德里，在皇马训练基地见到偶像 C 罗并合影。', '去馬德里，在皇馬訓練基地見到偶像 C 羅並合影。', 'Goes to Madrid, meets his idol Ronaldo at Real’s training ground and has a photo taken.', 'Il part à Madrid, rencontre son idole Ronaldo au centre d’entraînement du Real et pose avec lui.')
        },
        {
          age: '14', year: '2013',
          text: T('拒绝多家豪门，选择摩纳哥，因为那里愿意给年轻人机会。', '拒絕多家豪門，選擇摩納哥，因為那裡願意給年輕人機會。', 'Turns down bigger clubs for Monaco, who were willing to play teenagers.', 'Il refuse plusieurs grands clubs pour Monaco, qui fait jouer les jeunes.')
        },
        {
          age: '16', year: '2015',
          text: T('一线队首秀，16 岁 347 天，打破亨利保持的队史纪录。', '一線隊首秀，16 歲 347 天，打破亨利保持的隊史紀錄。', 'First-team debut at 16 years 347 days, breaking Thierry Henry’s club record.', 'Première avec les pros à 16 ans et 347 jours, battant le record de Thierry Henry.')
        }
      ],
      idol: {
        title: T('克里斯蒂亚诺·罗纳尔多', '克里斯蒂亞諾·羅納度', 'Cristiano Ronaldo', 'Cristiano Ronaldo'),
        text: T(
          '房间里贴满他的海报，练球时学他的庆祝动作。2012 年 13 岁，他跟着家人去马德里，在皇马训练基地见到本人，合了一张影。',
          '房間裡貼滿他的海報，練球時學他的慶祝動作。2012 年 13 歲，他跟著家人去馬德里，在皇馬訓練基地見到本人，合了一張影。',
          'His walls were covered in Ronaldo posters and he copied the celebration in the garden. In 2012, aged 13, he went to Madrid, met him at Real’s training ground and took a photo.',
          'Ses murs étaient couverts de posters de Ronaldo et il imitait sa célébration dans le jardin. En 2012, à 13 ans, il va à Madrid, le rencontre au centre d’entraînement et pose avec lui.'
        ),
        note: T(
          '十二年后他加盟皇马，那张照片被全世界翻出来重发了一遍。',
          '十二年後他加盟皇馬，那張照片被全世界翻出來重發了一遍。',
          'Twelve years later he signed for Real Madrid, and that photo was republished everywhere.',
          'Douze ans plus tard, il signait au Real Madrid — et la photo ressortait partout.'
        )
      },
      life: [
        {
          label: T('睡觉', '睡覺', 'Sleep', 'Sommeil'),
          text: T('他自认最大的爱好就是睡觉，比赛前会睡很久，「恢复也是训练的一部分」。', '他自認最大的愛好就是睡覺，比賽前會睡很久，「恢復也是訓練的一部分」。', 'He says sleep is his favourite thing; before matches he sleeps long — “recovery is part of training”.', 'Il dit que dormir est son péché mignon ; avant les matches il dort longtemps — « la récupération fait partie de l’entraînement ».')
        },
        {
          label: T('篮球', '籃球', 'Basketball', 'Basket'),
          text: T('NBA 铁杆球迷，常去现场看球；他说篮球的节奏影响了他对空间的理解。', 'NBA 鐵桿球迷，常去現場看球；他說籃球的節奏影響了他對空間的理解。', 'A devoted NBA fan who goes to games; he says basketball’s rhythm shaped how he reads space.', 'Grand fan de NBA, il va voir des matches ; le rythme du basket a, dit-il, nourri sa lecture des espaces.')
        },
        {
          label: T('家人', '家人', 'Family', 'Famille'),
          text: T('母亲谈合同，父亲看训练，弟弟也踢球——他的团队基本就是家人。', '母親談合同，父親看訓練，弟弟也踢球——他的團隊基本就是家人。', 'His mother handles contracts, his father watches training, his brother plays too — the team is the family.', 'Sa mère gère les contrats, son père suit les entraînements, son frère joue aussi : l’équipe, c’est la famille.')
        },
        {
          label: T('公益', '公益', 'Charity', 'Solidarité'),
          text: T('2020 年成立「Inspired by KM」协会，帮住院的孩子和青少年教育。', '2020 年成立「Inspired by KM」協會，幫住院的孩子和青少年教育。', 'Founded the “Inspired by KM” association in 2020, helping hospitalised children and youth education.', 'Il a créé l’association « Inspired by KM » en 2020, pour les enfants hospitalisés et l’éducation.')
        }
      ],
      note: T(
        '吃这件事他公开说得极少，球迷间流传的版本是家常菜和意面——没有权威出处，当八卦看。性格上，他场上话多、场下安静，采访常常一句讲完就停。',
        '吃這件事他公開說得極少，球迷間流傳的版本是家常菜和義大利麵——沒有權威出處，當八卦看。性格上，他場上話多、場下安靜，採訪常常一句講完就停。',
        'On food he has said almost nothing in public; the fan version is home cooking and pasta — no reliable source, take it as gossip. In character he is loud on the pitch and quiet off it, and often answers an interview in one sentence and stops.',
        'Sur la nourriture, il n’a presque rien dit publiquement ; la version des fans, c’est cuisine maison et pâtes — aucune source fiable, à prendre comme une rumeur. Sur le caractère : bavard sur le terrain, silencieux en dehors, et souvent une phrase suffit en interview.'
      )
    },

    /* =========================================================
     * 02 生涯
     * ========================================================= */
    clubs: [
      {
        id: 'monaco',
        name: T('摩纳哥', '摩納哥', 'AS Monaco', 'AS Monaco'),
        years: '2013 — 2017',
        number: '29',
        status: T('青训 → 一线队', '青訓 → 一線隊', 'Academy → first team', 'Centre → équipe première'),
        lead: T('从青训营到欧冠四强，只用了一年半。', '從青訓營到歐冠四強，只用了一年半。', 'From the academy to a Champions League semi-final in eighteen months.', 'Du centre de formation à une demi-finale de Ligue des champions en dix-huit mois.'),
        points: [
          T('14 岁加入摩纳哥青训。此前皇马、切尔西、曼城都找过他，他挑了最愿意给年轻人上场的那一家。', '14 歲加入摩納哥青訓。此前皇馬、切爾西、曼城都找過他，他挑了最願意給年輕人上場的那一家。', 'He joined at 14. Real Madrid, Chelsea and City had all come calling; he picked the club most willing to actually play him.', 'Il arrive à 14 ans. Le Real, Chelsea et City l’avaient approché ; il choisit le club prêt à le faire jouer.'),
          T('2015 年 12 月 2 日一线队首秀，16 岁 347 天，打破亨利保持的队史最年轻出场纪录。', '2015 年 12 月 2 日一線隊首秀，16 歲 347 天，打破亨利保持的隊史最年輕出場紀錄。', 'First-team debut on 2 December 2015 at 16 years 347 days, breaking Henry’s record as the club’s youngest player.', 'Première le 2 décembre 2015, à 16 ans et 347 jours : il bat le record de précocité d’Henry.'),
          T('2016/17 赛季爆发：各项赛事 26 球，法甲冠军（摩纳哥 17 年来的第一个），欧冠打进四强。', '2016/17 賽季爆發：各項賽事 26 球，法甲冠軍（摩納哥 17 年來的第一個），歐冠打進四強。', '2016/17 exploded: 26 goals in all competitions, a first Ligue 1 title in 17 years, and a Champions League semi-final.', '2016/17 : 26 buts toutes compétitions, un titre de Ligue 1 attendu depuis 17 ans, et une demi-finale de C1.'),
          T('欧冠淘汰赛连斩曼城和多特蒙德，全欧洲第一次认真讨论「下一个亨利」。', '歐冠淘汰賽連斬曼城和多特蒙德，全歐洲第一次認真討論「下一個亨利」。', 'City and Dortmund were knocked out in the knockouts, and Europe started talking about “the next Henry”.', 'City puis Dortmund éliminés : l’Europe commence à parler du « nouveau Henry ».')
        ],
        match: {
          label: T('2017 · 欧冠 1/8 决赛', '2017 · 歐冠 16 強', '2017 · UCL round of 16', '2017 · 8es de C1'),
          text: T('主场 3 比 1 逆转曼城，他进球。那晚之后，报价单开始排队。', '主場 3 比 1 逆轉曼城，他進球。那晚之後，報價單開始排隊。', 'A 3-1 home win over Manchester City, with his goal. After that night the bids queued up.', 'Un 3-1 à domicile contre Manchester City, avec son but. Après cette soirée, les offres se sont alignées.')
        },
        note: T('他在摩纳哥只踢了两年一线队，却把「17 岁该有的样子」重新定义了一遍。', '他在摩納哥只踢了兩年一線隊，卻把「17 歲該有的樣子」重新定義了一遍。', 'Only two first-team years at Monaco, and he redefined what 17 was supposed to look like.', 'Deux ans seulement en équipe première, et il a redéfini ce que « 17 ans » voulait dire.')
      },
      {
        id: 'psg',
        name: T('巴黎圣日耳曼', '巴黎聖日耳曼', 'Paris Saint-Germain', 'Paris Saint-Germain'),
        years: '2017 — 2024',
        number: '29 → 7',
        status: T('先租后买 · 1.8 亿欧元', '先租後買 · 1.8 億歐元', 'Loan then €180m', 'Prêt puis 180 M€'),
        lead: T('七年，六个法甲冠军，队史射手王，和一座差一点的欧冠。', '七年，六個法甲冠軍，隊史射手王，和一座差一點的歐冠。', 'Seven years, six league titles, the club’s all-time top scorer — and the European Cup that stayed out of reach.', 'Sept ans, six titres, meilleur buteur de l’histoire du club — et la C1 qui reste hors de portée.'),
        points: [
          T('2017 年先租后买加盟，转会费 1.8 亿欧元，当时世界第二贵。', '2017 年先租後買加盟，轉會費 1.8 億歐元，當時世界第二貴。', 'Arrived on loan in 2017 then signed for €180m, then the second-most expensive transfer ever.', 'Arrivé en prêt en 2017 puis acheté pour 180 M€, alors le deuxième transfert le plus cher.'),
          T('六年法甲冠军、四座法国杯；国内能拿的基本都拿了。', '六年法甲冠軍、四座法國盃；國內能拿的基本都拿了。', 'Six league titles and four French Cups — basically everything domestic.', 'Six titres et quatre Coupes de France : tout ce qui se gagne en France.'),
          T('2020 年欧冠决赛 0 比 1 输给拜仁，是他最接近大耳朵杯的一次。', '2020 年歐冠決賽 0 比 1 輸給拜仁，是他最接近大耳朵盃的一次。', 'The 2020 final, lost 1-0 to Bayern, was as close as he got to the big cup.', 'La finale 2020, perdue 1-0 contre le Bayern, reste son plus près du trophée.'),
          T('2021 年 2 月诺坎普帽子戏法，巴萨 1 比 4 巴黎。', '2021 年 2 月諾坎普帽子戲法，巴薩 1 比 4 巴黎。', 'February 2021: a hat-trick at the Camp Nou, Barcelona 1-4 Paris.', 'Février 2021 : un triplé au Camp Nou, Barça 1-4 Paris.'),
          T('2023 年 3 月成为巴黎队史射手王，超过卡瓦尼；2024 年 5 月自由身离队，七年 256 球。', '2023 年 3 月成為巴黎隊史射手王，超過卡瓦尼；2024 年 5 月自由身離隊，七年 256 球。', 'In March 2023 he passed Cavani as the club’s top scorer; in May 2024 he left on a free, with 256 goals in seven years.', 'En mars 2023, il dépasse Cavani ; en mai 2024, il part libre, avec 256 buts en sept ans.')
        ],
        match: {
          label: T('2020 · 欧冠决赛', '2020 · 歐冠決賽', '2020 · Champions League final', '2020 · Finale de C1'),
          text: T('里斯本，巴黎 0 比 1 拜仁。他有一次单刀被诺伊尔挡出，那球之后巴黎又等了四年。', '里斯本，巴黎 0 比 1 拜仁。他有一次單刀被諾伊爾擋出，那球之後巴黎又等了四年。', 'Lisbon: Paris 0-1 Bayern. His one-on-one was saved by Neuer, and Paris waited another four years.', 'Lisbonne : Paris 0-1 Bayern. Son face-à-face est repoussé par Neuer, et Paris attendra quatre ans de plus.')
        },
        note: T('在巴黎他拿遍了国内能拿的，也一次次在欧冠淘汰赛里被记住「差一口气」。', '在巴黎他拿遍了國內能拿的，也一次次在歐冠淘汰賽裡被記住「差一口氣」。', 'In Paris he won everything domestic, and was remembered, again and again, for being one breath short in Europe.', 'À Paris, il a tout gagné en France, et on retiendra qu’il a toujours manqué un souffle en Europe.')
      },
      {
        id: 'real',
        name: T('皇家马德里', '皇家馬德里', 'Real Madrid', 'Real Madrid'),
        years: '2024 — ',
        number: '9',
        status: T('自由转会', '自由轉會', 'Free transfer', 'Transfert libre'),
        lead: T('儿时偶像的球队，白色 9 号。', '兒時偶像的球隊，白色 9 號。', 'His childhood idol’s club, in the white number 9.', 'Le club de son idole d’enfance, avec le 9 blanc.'),
        points: [
          T('2024 年 7 月 16 日伯纳乌亮相，八万人到场。', '2024 年 7 月 16 日伯納烏亮相，八萬人到場。', 'Unveiled at the Bernabéu on 16 July 2024 in front of 80,000 people.', 'Présenté au Bernabéu le 16 juillet 2024 devant 80 000 personnes.'),
          T('2024 年 8 月 14 日欧洲超级杯首秀即进球，2 比 0 亚特兰大，第一场就拿到第一个冠军。', '2024 年 8 月 14 日歐洲超級盃首秀即進球，2 比 0 亞特蘭大，第一場就拿到第一個冠軍。', 'On 14 August 2024 he scored on his debut in the UEFA Super Cup, 2-0 against Atalanta — a trophy in his first match.', 'Le 14 août 2024, but dès son premier match en Supercoupe, 2-0 contre l’Atalanta : un trophée d’entrée.'),
          T('位置从左边锋往中路收，和维尼修斯、贝林厄姆分享球权——职业生涯第二次「重新学踢球」。', '位置從左邊鋒往中路收，和維尼修斯、貝林厄姆分享球權——職業生涯第二次「重新學踢球」。', 'He drifts inside from the left and shares the ball with Vinícius and Bellingham — the second time he has had to relearn his own game.', 'Il rentre du côté gauche et partage le ballon avec Vinícius et Bellingham : la deuxième fois qu’il doit réapprendre son jeu.'),
          T('西甲首球、欧冠首球都在处子赛季的前几个月完成。', '西甲首球、歐冠首球都在處子賽季的前幾個月完成。', 'His first La Liga and first Champions League goals both came within months.', 'Ses premiers buts en Liga et en C1 arrivent dans les premiers mois.')
        ],
        match: {
          label: T('2024 · 欧洲超级杯', '2024 · 歐洲超級盃', '2024 · UEFA Super Cup', '2024 · Supercoupe'),
          text: T('华沙，第一次穿白色 9 号出场，第 68 分钟推射破门。皇马生涯第一个进球，就是一座奖杯。', '華沙，第一次穿白色 9 號出場，第 68 分鐘推射破門。皇馬生涯第一個進球，就是一座獎盃。', 'Warsaw: first appearance in the white 9, and a side-footed finish on 68 minutes. His first Real goal came with a trophy attached.', 'Varsovie : première sortie avec le 9 blanc, et une frappe du plat du pied à la 68e. Son premier but madrilène valait un trophée.')
        },
        note: T('从摩纳哥到巴黎到马德里，他每次换舞台都要重新证明一次；这次是 25 岁，踢的是史上最难的位置。', '從摩納哥到巴黎到馬德里，他每次換舞台都要重新證明一次；這次是 25 歲，踢的是史上最難的位置。', 'Monaco, Paris, Madrid — every move meant proving it again. This time at 25, in the hardest shirt in football.', 'Monaco, Paris, Madrid : à chaque fois, prouver à nouveau. Cette fois à 25 ans, dans le maillot le plus lourd du football.')
      }
    ],

    numbers: {
      club: [
        { years: '2015–2017', team: T('摩纳哥', '摩納哥', 'Monaco', 'Monaco'), num: '29', note: T('一线队第一件球衣。', '一線隊第一件球衣。', 'His first senior shirt.', 'Son premier maillot pro.') },
        { years: '2017–2018', team: T('巴黎', '巴黎', 'Paris', 'Paris'), num: '29', note: T('刚来时没换号。', '剛來時沒換號。', 'He kept it in his first Paris season.', 'Il le garde à son arrivée à Paris.') },
        { years: '2018–2024', team: T('巴黎', '巴黎', 'Paris', 'Paris'), num: '7', note: T('世界杯之后接过 7 号，一穿六年。', '世界盃之後接過 7 號，一穿六年。', 'Took the 7 after the World Cup and kept it six years.', 'Il prend le 7 après le Mondial et le garde six ans.') },
        { years: '2024–', team: T('皇马', '皇馬', 'Real Madrid', 'Real Madrid'), num: '9', note: T('白色 9 号，本泽马之后的下一任。', '白色 9 號，本澤馬之後的下一任。', 'The white 9, the shirt after Benzema.', 'Le 9 blanc, après Benzema.') }
      ],
      national: [
        { years: '2017–', team: T('法国', '法國', 'France', 'France'), num: '10', note: T('国家队 10 号，2023 年起还戴袖标。', '國家隊 10 號，2023 年起還戴袖標。', 'France’s 10, and the armband since 2023.', 'Le 10 des Bleus, et le brassard depuis 2023.') }
      ]
    },

    /* =========================================================
     * 03 赛季
     * ========================================================= */
    seasons: [
      {
        years: '2015/16', age: '16', club: T('摩纳哥', '摩納哥', 'Monaco', 'Monaco'), number: '29',
        headline: T('16 岁，先让纪录破掉', '16 歲，先讓紀錄破掉', 'Sixteen, and a record gone', 'Seize ans, et un record tombe'),
        body: T(
          '12 月 2 日替补登场，16 岁 347 天，成为摩纳哥队史最年轻的出场球员——上一个纪录是亨利。赛季后半段他拿到稳定的替补时间，法国媒体第一次把他和「亨利」放进同一个句子。',
          '12 月 2 日替補登場，16 歲 347 天，成為摩納哥隊史最年輕的出場球員——上一個紀錄是亨利。賽季後半段他拿到穩定的替補時間，法國媒體第一次把他和「亨利」放進同一個句子。',
          'On 2 December he came off the bench at 16 years 347 days to become Monaco’s youngest ever player — the previous record belonged to Thierry Henry. By spring he was a fixture in the rotation, and the French press put his name next to Henry’s.',
          'Le 2 décembre, il entre en jeu à 16 ans et 347 jours et devient le plus jeune joueur de l’histoire de Monaco — le record appartenait à Thierry Henry. Au printemps, il est entré dans la rotation, et la presse a osé la comparaison.'
        ),
        match: {
          label: T('2015 · 法甲首秀', '2015 · 法甲首秀', '2015 · Ligue 1 debut', '2015 · Premier match'),
          text: T('对卡昂，第 88 分钟换下科恩特朗，在路易二世球场完成职业首秀。', '對卡昂，第 88 分鐘換下科恩特朗，在路易二世球場完成職業首秀。', 'On in the 88th minute for Fábio Coentrão, he made his professional debut against Caen at the Stade Louis-II.', 'Entré à la 88e minute à la place de Fábio Coentrão, il fait ses débuts professionnels face à Caen au stade Louis-II.'),
        }
      },
      {
        years: '2016/17', age: '17', club: T('摩纳哥', '摩納哥', 'Monaco', 'Monaco'), number: '29',
        headline: T('一年之内，从新星变成答案', '一年之內，從新星變成答案', 'In one year: from prospect to answer', 'En un an : du espoir à la réponse'),
        body: T(
          '各项赛事 26 球，法甲冠军（摩纳哥 17 年来的第一个），欧冠四强。他把整支球队的进攻速度提了一档，欧洲豪门开始排队。',
          '各項賽事 26 球，法甲冠軍（摩納哥 17 年來的第一個），歐冠四強。他把整支球隊的進攻速度提了一檔，歐洲豪門開始排隊。',
          '26 goals in all competitions, a first Ligue 1 title in 17 years, a Champions League semi-final. He lifted the whole team’s attacking speed by a gear, and Europe started queuing.',
          '26 buts toutes compétitions, un premier titre en 17 ans, une demi-finale de C1. Il a fait monter d’un cran la vitesse de toute l’équipe, et l’Europe a fait la queue.'
        ),
        match: {
          label: T('2017 · 欧冠 16 强 / 8 强', '2017 · 歐冠 16 強 / 8 強', '2017 · UCL last 16 and quarters', '2017 · 8es et quarts de C1'),
          text: T('对曼城主场 3 比 1 他进球；对多特蒙德两回合都有进球。', '對曼城主場 3 比 1 他進球；對多特蒙德兩回合都有進球。', 'He scored in the 3-1 home win over City, and in both legs against Dortmund.', 'Il marque dans le 3-1 contre City, et lors des deux matches face à Dortmund.')
        },
        note: T('那个赛季的摩纳哥被叫作「青春风暴」，他是风暴中心。', '那個賽季的摩納哥被叫作「青春風暴」，他是風暴中心。', 'That Monaco side was nicknamed the youth storm. He was the eye of it.', 'Ce Monaco-là était surnommé « la tempête de jeunesse ». Il en était le centre.')
      },
      {
        years: '2017/18', age: '18', club: T('巴黎', '巴黎', 'Paris', 'Paris'), number: '29',
        headline: T('1.8 亿的身价，第一年就交作业', '1.8 億的身價，第一年就交作業', 'A €180m price tag, and he delivered', '180 M€, et il a répondu'),
        body: T(
          '先租后买加盟巴黎，各项赛事 21 球，国内三冠（法甲、法国杯、联赛杯）。欧冠 16 强被皇马淘汰，两回合都被重点照顾。',
          '先租後買加盟巴黎，各項賽事 21 球，國內三冠（法甲、法國盃、聯賽盃）。歐冠 16 強被皇馬淘汰，兩回合都被重點照顧。',
          'Loan then permanent at Paris: 21 goals, a domestic treble. In Europe, Real Madrid knocked them out in the last 16, with two defenders assigned to him.',
          'Prêt puis achat : 21 buts et un triplé domestique. En C1, le Real l’élimine en 8es, avec deux défenseurs sur lui.'
        ),
        match: {
          label: T('2018 · 法国杯决赛', '2018 · 法國盃決賽', '2018 · Coupe de France final', '2018 · Finale de Coupe'),
          text: T('巴黎 2 比 0 击败莱塞比耶，洛塞尔索和卡瓦尼进球。姆巴佩拿到个人首座法国杯。', '巴黎 2 比 0 擊敗萊塞比耶，洛塞爾索和卡瓦尼進球。姆巴佩拿到個人首座法國盃。', 'Paris beat Les Herbiers 2–0 with goals from Lo Celso and Cavani. Mbappé won his first Coupe de France.', 'Paris bat Les Herbiers 2-0 grâce à Lo Celso et Cavani. Mbappé remporte sa première Coupe de France.'),
        },
        note: T('18 岁就背上世界第二贵的价签，这一年他先学会了怎么在被针对的情况下踢球。', '18 歲就背上世界第二貴的價簽，這一年他先學會了怎麼在被針對的情況下踢球。', 'At 18, carrying the second-biggest fee in the world, he learned how to play while being targeted.', 'À 18 ans, avec le deuxième transfert le plus cher du monde, il a appris à jouer quand on le cible.')
      },
      {
        years: '2018/19', age: '19', club: T('巴黎', '巴黎', 'Paris', 'Paris'), number: '7',
        headline: T('换 7 号，也换成法甲射手王', '換 7 號，也換成法甲射手王', 'New number, new status', 'Nouveau numéro, nouveau statut'),
        body: T(
          '世界杯冠军归来，接过 7 号球衣，法甲 33 球拿下金靴。巴黎卫冕法甲，欧冠又在 16 强被曼联逆转。',
          '世界盃冠軍歸來，接過 7 號球衣，法甲 33 球拿下金靴。巴黎衛冕法甲，歐冠又在 16 強被曼聯逆轉。',
          'Back from the World Cup he took the number 7 and scored 33 league goals to win the Golden Boot. Paris retained the title; United turned them over in the last 16 again.',
          'De retour du Mondial, il prend le 7 et inscrit 33 buts en championnat : Soulier d’Or. Paris conserve son titre ; United renverse encore le club en 8es.'
        ),
        match: {
          label: T('2019 · 对甘冈', '2019 · 對甘岡', '2019 · vs Guingamp', '2019 · contre Guingamp'),
          text: T('帽子戏法。那个赛季他多次用一次加速直接终结比赛。', '帽子戲法。那個賽季他多次用一次加速直接終結比賽。', 'A hat-trick. That season he ended games with a single acceleration, repeatedly.', 'Un triplé. Cette saison-là, une seule accélération suffisait à tuer un match.')
        },
        note: T('从这一年起，他不再只是「快」，而是「快得有用」。', '從這一年起，他不再只是「快」，而是「快得有用」。', 'From this year on he was not just fast — the speed had a purpose.', 'À partir de là, il n’était plus seulement rapide : la vitesse servait à quelque chose.')
      },
      {
        years: '2019/20', age: '20', club: T('巴黎', '巴黎', 'Paris', 'Paris'), number: '7',
        headline: T('走到欧冠决赛，然后停在那里', '走到歐冠決賽，然後停在那裡', 'To the final, and no further', 'Jusqu’en finale, pas plus loin'),
        body: T(
          '疫情腰斩的法甲冠军，法国杯、联赛杯，欧冠一路走到里斯本决赛。0 比 1 输给拜仁，是他离大耳朵杯最近的一次。',
          '疫情腰斬的法甲冠軍，法國盃、聯賽盃，歐冠一路走到里斯本決賽。0 比 1 輸給拜仁，是他離大耳朵盃最近的一次。',
          'A curtailed title, plus both cups, and a run to the final in Lisbon. The 1-0 defeat to Bayern remains the closest he has come to the European Cup.',
          'Un titre écourté, les deux coupes, et une finale à Lisbonne. La défaite 1-0 contre le Bayern reste son plus près de la C1.'
        ),
        match: {
          label: T('2020 · 欧冠决赛', '2020 · 歐冠決賽', '2020 · Champions League final', '2020 · Finale de C1'),
          text: T('那次单刀被诺伊尔挡出，很多巴黎球迷至今记得那一下。', '那次單刀被諾伊爾擋出，很多巴黎球迷至今記得那一下。', 'The one-on-one Neuer saved — Paris fans still remember the moment.', 'Ce face-à-face repoussé par Neuer — les fans parisiens s’en souviennent encore.')
        }
      },
      {
        years: '2020/21', age: '21', club: T('巴黎', '巴黎', 'Paris', 'Paris'), number: '7',
        headline: T('42 球，和一场诺坎普的帽子戏法', '42 球，和一場諾坎普的帽子戲法', '42 goals, and a hat-trick at the Camp Nou', '42 buts et un triplé au Camp Nou'),
        body: T(
          '各项赛事 42 球，个人数据最好的一年之一。欧冠 16 强客场 4 比 1 击败巴萨，他在诺坎普戴帽；半决赛被曼城淘汰，法甲冠军被里尔拿走。',
          '各項賽事 42 球，個人數據最好的一年之一。歐冠 16 強客場 4 比 1 擊敗巴薩，他在諾坎普戴帽；半決賽被曼城淘汰，法甲冠軍被里爾拿走。',
          '42 goals in all competitions, one of his best seasons. A 4-1 win at Barcelona in the last 16, with a hat-trick at the Camp Nou; City ended the run in the semis, and Lille took the league.',
          '42 buts, l’une de ses meilleures saisons. Un 4-1 au Barça en 8es, avec un triplé au Camp Nou ; City stoppe la route en demies, Lille prend le titre.'
        ),
        match: {
          label: T('2021 · 诺坎普', '2021 · 諾坎普', '2021 · Camp Nou', '2021 · Camp Nou'),
          text: T('欧冠淘汰赛客场帽子戏法，历史上极少有人做到。', '歐冠淘汰賽客場帽子戲法，歷史上極少有人做到。', 'A hat-trick away from home in a European knockout tie — very few have done it.', 'Un triplé à l’extérieur en phase à élimination directe : très peu l’ont fait.')
        },
        note: T('那一年他证明了自己不只是「法甲射手」，而是能在任何球场决定比赛的人。', '那一年他證明了自己不只是「法甲射手」，而是能在任何球場決定比賽的人。', 'That year proved he was not just a Ligue 1 scorer but someone who decides games anywhere.', 'Cette année-là, il a prouvé qu’il n’était pas qu’un buteur de Ligue 1, mais un joueur qui décide partout.')
      },
      {
        years: '2021/22', age: '22', club: T('巴黎', '巴黎', 'Paris', 'Paris'), number: '7',
        headline: T('39 球，和一次没成的转会', '39 球，和一次沒成的轉會', '39 goals, and the move that never happened', '39 buts, et un transfert qui n’a pas eu lieu'),
        body: T(
          '各项赛事 39 球，法甲冠军。夏天皇马报价，交易没成，他续约到 2025。欧冠 16 强对皇马，首回合补时绝杀，次回合在伯纳乌进球，但巴黎被逆转。',
          '各項賽事 39 球，法甲冠軍。夏天皇馬報價，交易沒成，他續約到 2025。歐冠 16 強對皇馬，首回合補時絕殺，次回合在伯納烏進球，但巴黎被逆轉。',
          '39 goals and the league title. Real Madrid bid in the summer, the deal collapsed, and he signed to 2025. In the last 16 he scored a stoppage-time winner in Paris and again at the Bernabéu — but Paris were knocked out.',
          '39 buts et le titre. Le Real propose en été, l’accord échoue, il prolonge jusqu’en 2025. En 8es, il marque au bout du temps additionnel à Paris puis au Bernabéu — mais Paris saute.'
        ),
        match: {
          label: T('2022 · 对皇马首回合', '2022 · 對皇馬首回合', '2022 · vs Real, first leg', '2022 · Real, aller'),
          text: T('第 94 分钟单刀挑射，1 比 0 绝杀。', '第 94 分鐘單刀挑射，1 比 0 絕殺。', 'Minute 94: through on goal, a clipped finish, 1-0.', '94e minute : en face-à-face, un piqué du pied, 1-0.')
        }
      },
      {
        years: '2022/23', age: '23', club: T('巴黎', '巴黎', 'Paris', 'Paris'), number: '7',
        headline: T('世界杯决赛帽子戏法，和队史射手王', '世界盃決賽帽子戲法，和隊史射手王', 'A final hat-trick, and the club record', 'Un triplé en finale, et le record du club'),
        body: T(
          '卡塔尔世界杯 8 球拿金靴，决赛帽子戏法却输在点球。回到俱乐部，3 月超过卡瓦尼成为巴黎队史射手王，法甲冠军。',
          '卡達世界盃 8 球拿金靴，決賽帽子戲法卻輸在點球。回到俱樂部，3 月超過卡瓦尼成為巴黎隊史射手王，法甲冠軍。',
          'Eight goals and the Golden Boot in Qatar, a hat-trick in the final, and a defeat on penalties. Back at club level he passed Cavani in March to become Paris’s record scorer, and won the league.',
          'Huit buts et le Soulier d’Or au Qatar, un triplé en finale, et une défaite aux tirs au but. En club, il dépasse Cavani en mars et devient le meilleur buteur de l’histoire du PSG.'
        ),
        match: {
          label: T('2023 · 对南特', '2023 · 對南特', '2023 · vs Nantes', '2023 · contre Nantes'),
          text: T('打进巴黎生涯第 201 球，队史第一。', '打進巴黎生涯第 201 球，隊史第一。', 'His 201st goal for the club: top of the list.', 'Son 201e but pour le club : premier de l’histoire.')
        },
        note: T('这一年个人荣誉和团队遗憾同时拉满，也是「强和遗憾可以同时成立」这句话的出处。', '這一年個人榮譽和團隊遺憾同時拉滿，也是「強和遺憾可以同時成立」這句話的出處。', 'The year individual honours peaked while the team fell short — the origin of “brilliance and regret can coexist”.', 'L’année où les honneurs individuels ont culminé pendant que l’équipe échouait.')
      },
      {
        years: '2023/24', age: '24', club: T('巴黎', '巴黎', 'Paris', 'Paris'), number: '7',
        headline: T('最后一季，44 球，和没走完的欧冠', '最後一季，44 球，和沒走完的歐冠', 'A last season: 44 goals, and Europe again', 'Une dernière saison : 44 buts, et l’Europe encore'),
        body: T(
          '各项赛事 44 球，法甲冠军、法国杯。欧冠半决赛被多特蒙德淘汰，赛季结束后宣布离队，七年巴黎生涯 256 球收官。',
          '各項賽事 44 球，法甲冠軍、法國盃。歐冠半決賽被多特蒙德淘汰，賽季結束後宣布離隊，七年巴黎生涯 256 球收官。',
          '44 goals, the league and the cup. Dortmund knocked them out in the semi-final, and at the end of the season he announced he was leaving: 256 goals in seven years.',
          '44 buts, le championnat et la coupe. Dortmund élimine le PSG en demi-finale, et en fin de saison il annonce son départ : 256 buts en sept ans.'
        ),
        match: {
          label: T('2024 · 主场告别', '2024 · 主場告別', '2024 · The farewell', '2024 · Les adieux'),
          text: T('5 月 12 日，王子公园球场全场喊他的名字。', '5 月 12 日，王子公園球場全場喊他的名字。', '12 May, the Parc des Princes chanting his name.', 'Le 12 mai, le Parc des Princes scandait son nom.')
        }
      },
      {
        years: '2024/25', age: '25', club: T('皇马', '皇馬', 'Real Madrid', 'Real Madrid'), number: '9',
        headline: T('白色 9 号，第一年先学新位置', '白色 9 號，第一年先學新位置', 'The white 9, learning a new position', 'Le 9 blanc, un nouveau poste'),
        body: T(
          '自由身加盟，8 月 14 日欧洲超级杯首秀进球就夺冠。西甲和欧冠的双线节奏、和维尼修斯的位置分配，让他第二次「重新学踢球」。',
          '自由身加盟，8 月 14 日歐洲超級盃首秀進球就奪冠。西甲和歐冠的雙線節奏、和維尼修斯的位置分配，讓他第二次「重新學踢球」。',
          'A free transfer, then a goal and a trophy on his debut in the Super Cup on 14 August. The La Liga–Champions League rhythm and sharing space with Vinícius meant relearning his game.',
          'Arrivé libre, but et trophée dès ses débuts en Supercoupe le 14 août. Le rythme Liga–C1 et le partage de l’espace avec Vinícius : un jeu à réapprendre.'
        ),
        match: {
          label: T('2024 · 欧洲超级杯', '2024 · 歐洲超級盃', '2024 · UEFA Super Cup', '2024 · Supercoupe'),
          text: T('第 68 分钟推射，2 比 0 亚特兰大。', '第 68 分鐘推射，2 比 0 亞特蘭大。', 'A side-footed finish on 68 minutes, 2-0 against Atalanta.', 'Une frappe du plat du pied à la 68e, 2-0 contre l’Atalanta.')
        }
      },
      {
        years: '2025/26', age: '26', club: T('皇马', '皇馬', 'Real Madrid', 'Real Madrid'), number: '9',
        headline: T('三座金靴，一种执念', '三座金靴，一種執念', 'Three Golden Boots, one obsession', 'Trois Souliers d’Or, une obsession'),
        body: T(
          '西甲 25 球、欧冠 15 球、世界杯 10 球，同一自然年三座金靴；俱乐部加国家队 58 球。个人荣誉堆到史无前例的高度，球队层面的欧冠仍在路上。',
          '西甲 25 球、歐冠 15 球、世界盃 10 球，同一自然年三座金靴；俱樂部加國家隊 58 球。個人榮譽堆到史無前例的高度，球隊層面的歐冠仍在路上。',
          '25 in La Liga, 15 in Europe, 10 at the World Cup: three Golden Boots in one calendar year, 58 goals for club and country. No one had stacked honours like this — the team’s European Cup is still missing.',
          '25 en Liga, 15 en C1, 10 en Coupe du monde : trois Souliers d’Or la même année civile, 58 buts en club et sélection. Du jamais-vu — mais la C1 du club manque toujours.'
        ),
        match: {
          national: true,
          label: T('2026 · 世界杯淘汰赛', '2026 · 世界盃淘汰賽', '2026 · World Cup knockout', '2026 · Phase finale du Mondial'),
          text: T('对摩洛哥内切兜射远角，世界杯历史总进球纪录继续由他改写。', '對摩洛哥內切兜射遠角，世界盃歷史總進球紀錄繼續由他改寫。', 'Cutting in against Morocco and curling into the far corner: the all-time World Cup record kept moving.', 'Face au Maroc, il rentre et enroule au second poteau : le record du Mondial continue de bouger.')
        },
        note: T('本卡数字沿用「数据面板」的站内口径，和前面各赛季的公开统计分开看。', '本卡數字沿用「數據面板」的站內口徑，和前面各賽季的公開統計分開看。', 'The numbers here follow the site’s 2026 figures; read them separately from the earlier public records.', 'Les chiffres de cette fiche suivent les données 2026 du site : à lire à part des saisons précédentes.')
      }
    ],

    /* =========================================================
     * 04 国家队
     * ========================================================= */
    national: {
      intro: T(
        '18 岁首秀，19 岁捧起世界杯，24 岁戴上队长袖标。法国队这十年，几乎就是他的十年。',
        '18 歲首秀，19 歲捧起世界盃，24 歲戴上隊長袖標。法國隊這十年，幾乎就是他的十年。',
        'Debut at 18, the World Cup at 19, the armband at 24. France’s last decade is basically his decade.',
        'Début à 18 ans, la Coupe du monde à 19, le brassard à 24. Les dix dernières années des Bleus sont les siennes.'
      ),
      facts: [
        { label: T('首秀', '首秀', 'Debut', 'Première'), value: T('2017.3.25 · 对卢森堡 · 18 岁 3 个月', '2017.3.25 · 對盧森堡 · 18 歲 3 個月', '25 Mar 2017 · Luxembourg · 18 yrs 3 mths', '25 mars 2017 · Luxembourg · 18 ans 3 mois') },
        { label: T('首球', '首球', 'First goal', 'Premier but'), value: T('2017.8 · 对荷兰', '2017.8 · 對荷蘭', 'Aug 2017 · Netherlands', 'août 2017 · Pays-Bas') },
        { label: T('号码', '號碼', 'Number', 'Numéro'), shirtNumber: true },
        { label: T('队长', '隊長', 'Captain', 'Capitaine'), value: T('2023 年起，接替洛里', '2023 年起，接替洛里', 'Since 2023, after Lloris', 'Depuis 2023, après Lloris') }
      ],
      tournaments: [
        {
          year: '2018', name: T('俄罗斯世界杯', '俄羅斯世界盃', 'World Cup, Russia', 'Mondial en Russie'),
          result: T('冠军 · 4 球 · 最佳年轻球员', '冠軍 · 4 球 · 最佳年輕球員', 'Champions · 4 goals · Best Young Player', 'Champions · 4 buts · meilleur jeune'),
          body: T('19 岁，7 场，决赛进球。法国 20 年后再次捧杯。', '19 歲，7 場，決賽進球。法國 20 年後再次捧盃。', 'Nineteen, seven games, a goal in the final. France’s first title in 20 years.', 'Dix-neuf ans, sept matches, un but en finale. Premier titre en 20 ans.')
        },
        {
          year: '2021', name: T('欧洲杯', '歐洲盃', 'Euro', 'Euro'),
          result: T('16 强', '16 強', 'Round of 16', '8es de finale'),
          body: T('点球大战输给瑞士，他罚失了关键点球。这一届是他国家队生涯最沉的一次。', '點球大戰輸給瑞士，他罰失了關鍵點球。這一屆是他國家隊生涯最沉的一次。', 'Beaten by Switzerland on penalties, with his miss the decisive one. The heaviest week of his France career.', 'Éliminés par la Suisse aux tirs au but, avec son échec décisif.')
        },
        {
          year: '2021', name: T('欧国联', '歐國聯', 'Nations League', 'Ligue des nations'),
          result: T('冠军', '冠軍', 'Champions', 'Vainqueurs'),
          body: T('决赛 2 比 1 西班牙，他打进制胜球。', '決賽 2 比 1 西班牙，他打進制勝球。', 'A 2-1 win over Spain in the final, with the winner from him.', 'Victoire 2-1 contre l’Espagne en finale, but décisif de sa part.')
        },
        {
          year: '2022', name: T('卡塔尔世界杯', '卡達世界盃', 'World Cup, Qatar', 'Mondial au Qatar'),
          result: T('亚军 · 8 球金靴', '亞軍 · 8 球金靴', 'Runners-up · 8 goals, Golden Boot', 'Finalistes · 8 buts, Soulier d’Or'),
          body: T('决赛帽子戏法，点球大战输给阿根廷。世界杯决赛帽子戏法，历史上只有两次。', '決賽帽子戲法，點球大戰輸給阿根廷。世界盃決賽帽子戲法，歷史上只有兩次。', 'A hat-trick in the final, and defeat on penalties to Argentina. Only two men have scored three in a World Cup final.', 'Un triplé en finale, et une défaite aux tirs au but contre l’Argentine. Seuls deux joueurs ont réussi un triplé en finale.')
        },
        {
          year: '2024', name: T('德国欧洲杯', '德國歐洲盃', 'Euro, Germany', 'Euro en Allemagne'),
          result: T('四强', '四強', 'Semi-finals', 'Demi-finales'),
          body: T('小组赛鼻梁骨折，戴面具踢完这届；八强点球淘汰葡萄牙，半决赛输给西班牙。', '小組賽鼻樑骨折，戴面具踢完這屆；八強點球淘汰葡萄牙，半決賽輸給西班牙。', 'He broke his nose in the group stage and played on in a mask; France beat Portugal on penalties, then lost to Spain.', 'Nez cassé dès les poules, il a joué avec un masque ; la France sort le Portugal aux tirs au but, puis perd contre l’Espagne.')
        },
        {
          year: '2026', name: T('世界杯', '世界盃', 'World Cup', 'Coupe du monde'),
          result: T('金靴 · 10 球', '金靴 · 10 球', 'Golden Boot · 10 goals', 'Soulier d’Or · 10 buts'),
          body: T('单届 10 球，世界杯历史总进球来到 22 球，独占第一。', '單屆 10 球，世界盃歷史總進球來到 22 球，獨占第一。', 'Ten goals in one tournament, taking his World Cup total to 22 — alone at the top.', 'Dix buts en un tournoi, 22 au total en Coupe du monde : seul en tête.')
        }
      ],
      cup: {
        lead: T(
          '他不是那支法国队名气最大的，但他是对手最不想看到的——球一到他脚下，整条防线就得往后退十米。',
          '他不是那支法國隊名氣最大的，但他是對手最不想看到的——球一到他腳下，整條防線就得往後退十米。',
          'He was not the biggest name in that France squad, but he was the one opponents dreaded: the moment the ball reached him, the whole back line dropped ten metres.',
          'Il n’était pas le plus grand nom de cette équipe, mais celui que les adversaires redoutaient : dès que le ballon lui arrivait, toute la défense reculait de dix mètres.'
        ),
        matches: [
          { round: T('小组赛', '小組賽', 'Group', 'Poules'), vs: T('澳大利亚', '澳大利亞', 'Australia', 'Australie'), score: '2-1', act: T('首发，右路持续冲击。', '首發，右路持續衝擊。', 'Started, kept attacking the right.', 'Titulaire, il attaque sans arrêt à droite.') },
          { round: T('小组赛', '小組賽', 'Group', 'Poules'), vs: T('秘鲁', '秘魯', 'Peru', 'Pérou'), score: '1-0', act: T('抢点破门，成为法国队史世界杯最年轻进球者。', '搶點破門，成為法國隊史世界盃最年輕進球者。', 'A poacher’s finish: France’s youngest ever World Cup scorer.', 'But de renard : plus jeune buteur français en Coupe du monde.') },
          { round: T('小组赛', '小組賽', 'Group', 'Poules'), vs: T('丹麦', '丹麥', 'Denmark', 'Danemark'), score: '0-0', act: T('轮换出场，双方都留力。', '輪換出場，雙方都留力。', 'Rotated in; both sides saved their legs.', 'Entré dans la rotation, match sans rythme.') },
          { round: T('1/8 决赛', '16 強', 'Round of 16', '8es'), vs: T('阿根廷', '阿根廷', 'Argentina', 'Argentine'), score: '4-3', act: T('造点 + 梅开二度，一场淘汰赛两次破门。', '造點 + 梅開二度，一場淘汰賽兩次破門。', 'Won the penalty and scored twice in one knockout game.', 'Il obtient le penalty et marque deux fois.') },
          { round: T('1/4 决赛', '8 強', 'Quarter-final', 'Quarts'), vs: T('乌拉圭', '烏拉圭', 'Uruguay', 'Uruguay'), score: '2-0', act: T('首发，反击里反复拉扯对方防线。', '首發，反擊裡反覆拉扯對方防線。', 'Started, stretching the defence on every counter.', 'Titulaire, il étire la défense à chaque contre.') },
          { round: T('半决赛', '半決賽', 'Semi-final', 'Demies'), vs: T('比利时', '比利時', 'Belgium', 'Belgique'), score: '1-0', act: T('牵制比利时右路，法国靠乌姆蒂蒂的头球过关。', '牽制比利時右路，法國靠烏姆蒂蒂的頭球過關。', 'Pinned Belgium’s right side; Umtiti’s header settled it.', 'Il fixe le côté droit belge ; la tête d’Umtiti décide.') },
          { round: T('决赛', '決賽', 'Final', 'Finale'), vs: T('克罗地亚', '克羅埃西亞', 'Croatia', 'Croatie'), score: '4-2', act: T('第 65 分钟远射破门，成为世界杯决赛史上第二个进球的青少年（第一个是贝利）。', '第 65 分鐘遠射破門，成為世界盃決賽史上第二個進球的青少年（第一個是貝利）。', 'A strike on 65 minutes made him the second teenager ever to score in a World Cup final, after Pelé.', 'Une frappe à la 65e : deuxième adolescent buteur en finale, après Pelé.') }
        ],
        power: T(
          '统治力不在数据上，在对手的站位上。法国队由守转攻的第一选择永远是「找姆巴佩」，对手的边后卫不敢压上，中场不敢前顶——19 岁就能让对面整条防线后退十米，这在世界杯历史上很少见。',
          '統治力不在數據上，在對手的站位上。法國隊由守轉攻的第一選擇永遠是「找姆巴佩」，對手的邊後衛不敢壓上，中場不敢前頂——19 歲就能讓對面整條防線後退十米，這在世界盃歷史上很少見。',
          'The dominance was not in the numbers, it was in the opponents’ positioning. France’s first option in transition was always “find Mbappé”; full-backs stopped pushing up, midfielders stopped stepping out. A 19-year-old pushing a whole back line ten metres deeper is rare at any World Cup.',
          'La domination n’était pas dans les chiffres mais dans le placement adverse. La première option française en transition était toujours « trouver Mbappé » ; les latéraux ne montaient plus, les milieux n’osaient plus sortir. À 19 ans, faire reculer une défense entière de dix mètres est rare en Coupe du monde.'
        ),
        note: T(
          '那支法国队是整体最强的，他不是唯一的主角；但每一次提速，都从他脚下开始。',
          '那支法國隊是整體最強的，他不是唯一的主角；但每一次提速，都從他腳下開始。',
          'That France side was the strongest unit; he was not the only protagonist. But every change of pace started at his feet.',
          'Cette équipe était la plus forte collectivement ; il n’était pas le seul héros. Mais chaque accélération partait de ses pieds.'
        )
      }
    },

    /* =========================================================
     * 09 精神
     * ========================================================= */
    spirit: {
      items: [
        {
          title: T('把天赋当起点，不当借口', '把天賦當起點，不當藉口', 'Talent is the start, not the excuse', 'Le talent est un départ, pas une excuse'),
          text: T('速度是天生的，但头球、抢点、背身、传球是一年年补上的。24 岁以后他进的球，一半不靠跑。', '速度是天生的，但頭球、搶點、背身、傳球是一年年補上的。24 歲以後他進的球，一半不靠跑。', 'The speed was given. The headers, the near-post finishes, the hold-up play, the passing were added year by year. Half his goals after 24 came without a sprint.', 'La vitesse était donnée. Les têtes, les buts au premier poteau, le jeu dos au but, les passes : ajoutés année après année. Après 24 ans, la moitié de ses buts ne venaient pas d’un sprint.')
        },
        {
          title: T('野心说出口', '野心說出口', 'Say the ambition out loud', 'Dire son ambition'),
          text: T('公开说想拿欧冠、想拿金球、想去皇马。不装谦虚，也不怕被拿去当靶子。', '公開說想拿歐冠、想拿金球、想去皇馬。不裝謙虛，也不怕被拿去當靶子。', 'He said out loud that he wanted the Champions League, the Ballon d’Or, Real Madrid. No fake humility, and no fear of becoming the target.', 'Il a dit vouloir la C1, le Ballon d’Or, le Real. Pas de fausse modestie, et pas peur de devenir la cible.')
        },
        {
          title: T('敢换舞台', '敢換舞台', 'Brave enough to change stage', 'Oser changer de scène'),
          text: T('摩纳哥、巴黎、皇马，三次都在舒适区外重新开始。留在巴黎更安全，他还是走了。', '摩納哥、巴黎、皇馬，三次都在舒適區外重新開始。留在巴黎更安全，他還是走了。', 'Monaco, Paris, Madrid: three times starting over outside the comfort zone. Staying in Paris was safer; he left anyway.', 'Monaco, Paris, Madrid : trois fois repartir hors de sa zone de confort. Rester à Paris était plus sûr ; il est parti.')
        },
        {
          title: T('输得起，也记得住', '輸得起，也記得住', 'Lose well, and remember it', 'Savoir perdre, et s’en souvenir'),
          text: T('2022 决赛帽子戏法没赢，2024 欧冠半决赛出局，第二天照常训练。遗憾不解释，用下一个赛季回答。', '2022 決賽帽子戲法沒贏，2024 歐冠半決賽出局，第二天照常訓練。遺憾不解釋，用下一個賽季回答。', 'A hat-trick in the 2022 final and no trophy; out in the 2024 semis. Next morning he trained. Regret is not explained, it is answered next season.', 'Un triplé en finale 2022 sans titre, une sortie en demies 2024. Le lendemain, il s’entraînait. Le regret ne s’explique pas, il se répond.')
        },
        {
          title: T('出身不决定终点', '出身不決定終點', 'Where you start is not where you end', 'Le départ ne décide pas de l’arrivée'),
          text: T('邦迪 93 省，移民家庭，四岁在父亲带的队里踢球。成名后回去做公益、办训练营——这条路他一直在往回走。', '邦迪 93 省，移民家庭，四歲在父親帶的隊裡踢球。成名後回去做公益、辦訓練營——這條路他一直在往回走。', 'Bondy, the 93, an immigrant family, a four-year-old in his father’s team. Fame became a charity and camps back home — he keeps walking that road in reverse.', 'Bondy, le 93, une famille immigrée, un enfant de quatre ans dans l’équipe de son père. La célébrité est devenue association et stages au pays — il refait le chemin à l’envers.')
        }
      ],
      quote: T(
        '最后一句不是他说的，是我们看完这些年的结论：速度会被追上，选择不会。',
        '最後一句不是他說的，是我們看完這些年的結論：速度會被追上，選擇不會。',
        'The last line is not his — it is our conclusion after watching these years: speed gets caught, choices do not.',
        'La dernière phrase n’est pas de lui, c’est notre conclusion : la vitesse se rattrape, les choix non.'
      )
    },

    /* =========================================================
     * 06 数据
     * ========================================================= */
    stats: [
      {
        id: 'liga',
        kicker: T('西甲', '西甲', 'La Liga', 'Liga'),
        value: '25',
        unit: T('球', '球', 'goals', 'buts'),
        title: T('本赛季西甲进球（自动更新）', '本賽季西甲進球（自動更新）', 'La Liga goals this season (auto-updated)', 'Buts en Liga cette saison (mise à jour auto)'),
        desc: T('每天自动更新一次，数据来自 football-data.org。', '每天自動更新一次，資料來自 football-data.org。', 'Refreshed once a day from football-data.org.', 'Actualisé une fois par jour depuis football-data.org.'),
        badge: T('LIVE', 'LIVE', 'LIVE', 'LIVE')
      },
      {
        id: 'ucl',
        kicker: T('欧冠', '歐冠', 'UCL', 'C1'),
        value: '15',
        unit: T('球', '球', 'goals', 'buts'),
        title: T('2026 欧冠金靴', '2026 歐冠金靴', '2026 Champions League Golden Boot', 'Soulier d’Or de C1 2026'),
        desc: T('淘汰赛越往后，他越危险。', '淘汰賽越往後，他越危險。', 'The deeper the knockout rounds go, the more dangerous he gets.', 'Plus les tours à élimination avancent, plus il devient dangereux.'),
        badge: T('金靴', '金靴', 'Golden Boot', 'Soulier d’Or')
      },
      {
        id: 'wc',
        kicker: T('世界杯', '世界盃', 'World Cup', 'Mondial'),
        value: '10',
        unit: T('球', '球', 'goals', 'buts'),
        title: T('2026 世界杯金靴', '2026 世界盃金靴', '2026 World Cup Golden Boot', 'Soulier d’Or du Mondial 2026'),
        desc: T('单届十球，把一届世界杯变成个人舞台。', '單屆十球，把一屆世界盃變成個人舞台。', 'Ten goals in one tournament — a World Cup turned into a personal stage.', 'Dix buts en un tournoi : une Coupe du monde devenue sa scène.'),
        badge: T('金靴', '金靴', 'Golden Boot', 'Soulier d’Or')
      },
      {
        id: 'wc-total',
        kicker: T('历史', '歷史', 'All-time', 'Histoire'),
        value: '22',
        unit: T('球', '球', 'goals', 'buts'),
        title: T('世界杯历史总进球', '世界盃歷史總進球', 'All-time World Cup goals', 'Buts en Coupe du monde'),
        desc: T('超越所有前辈，独占世界杯射手榜首位。', '超越所有前輩，獨占世界盃射手榜首位。', 'Past every predecessor — alone at the top of the all-time list.', 'Devant tous ses prédécesseurs, seul en tête du classement historique.'),
        badge: T('历史第一', '歷史第一', 'No.1 all-time', 'Record absolu')
      },
      {
        id: 'year',
        kicker: T('2026 自然年', '2026 自然年', 'Calendar year', 'Année civile'),
        value: '58',
        unit: T('球', '球', 'goals', 'buts'),
        title: T('俱乐部 + 国家队总进球', '俱樂部 + 國家隊總進球', 'Club + country goals', 'Buts club + sélection'),
        desc: T('一整年，几乎每周都在进球。', '一整年，幾乎每週都在進球。', 'A whole year, scoring almost every week.', 'Une année entière, à marquer presque chaque semaine.'),
        badge: ''
      },
      {
        id: 'apps',
        kicker: T('世界杯', '世界盃', 'World Cup', 'Mondial'),
        value: '3',
        unit: T('届', '屆', 'tournaments', 'tournois'),
        title: T('世界杯出场', '世界盃出場', 'World Cup appearances', 'Participations au Mondial'),
        desc: T('20 场 20 球，场均一球。', '20 場 20 球，場均一球。', '20 matches, 20 goals — one per game.', '20 matchs, 20 buts — un par match.'),
        badge: T('场均 1 球', '場均 1 球', '1.0 per game', '1,0 par match')
      }
    ],

    honors: {
      total: 16,
      items: [
        {
          name: T('世界杯冠军', '世界盃冠軍', 'World Cup', 'Coupe du monde'),
          count: 1,
          gloss: T(
            '四年一次，国家队层面的最高荣誉；一名球员的职业生涯里，真正的机会往往只有两三次。',
            '四年一次，國家隊層面的最高榮譽；一名球員的職業生涯裡，真正的機會往往只有兩三次。',
            'Once every four years — the highest honour in national-team football, with only two or three real chances in a career.',
            'Tous les quatre ans : le sommet du football de sélection, avec deux ou trois vraies occasions dans une carrière.'
          )
        },
        {
          name: T('法甲冠军', '法甲冠軍', 'Ligue 1 title', 'Champion de Ligue 1'),
          count: 7,
          gloss: T(
            '联赛是三十多轮的长跑，七座意味着连续多年的稳定，而不是某一年的爆发。',
            '聯賽是三十多輪的長跑，七座意味著連續多年的穩定，而不是某一年的爆發。',
            'A league title is a 30-plus-round marathon; seven of them mean sustained excellence, not one hot season.',
            'Un titre de champion, c’est un marathon de trente journées ; sept titres disent la régularité, pas un pic.'
          )
        },
        {
          name: T('法国杯', '法國盃', 'Coupe de France', 'Coupe de France'),
          count: 4,
          gloss: T(
            '单场淘汰的杯赛最容易出冷门，能反复走到最后，靠的是抗压。',
            '單場淘汰的盃賽最容易出冷門，能反覆走到最後，靠的是抗壓。',
            'A one-off knockout cup is where upsets live; reaching the end again and again is about handling pressure.',
            'Une coupe à match unique, terre d’exploits : aller au bout plusieurs fois, c’est une affaire de sang-froid.'
          )
        },
        {
          name: T('欧洲金靴', '歐洲金靴', 'European Golden Shoe', 'Soulier d’Or européen'),
          count: 1,
          gloss: T(
            '把全欧洲联赛的进球数放在一起比，是跨联赛的射手第一。',
            '把全歐洲聯賽的進球數放在一起比，是跨聯賽的射手第一。',
            'Every European league’s goal tally compared at once — the continent’s top scorer across competitions.',
            'Tous les championnats d’Europe comparés : le meilleur buteur du continent, toutes ligues confondues.'
          )
        },
        {
          name: T('盖德·穆勒奖', '蓋德·穆勒獎', 'Gerd Müller Trophy', 'Trophée Gerd Müller'),
          count: 1,
          gloss: T(
            '颁给年度最佳前锋，看进球，也看效率。',
            '頒給年度最佳前鋒，看進球，也看效率。',
            'Awarded to the year’s best forward — goals, and how efficiently they came.',
            'Récompense le meilleur attaquant de l’année : les buts, et la façon de les marquer.'
          )
        },
        {
          name: T('金童奖', '金童獎', 'Golden Boy', 'Golden Boy'),
          count: 1,
          gloss: T(
            '21 岁以下欧洲最佳年轻球员，一名球员一辈子只能拿一次。',
            '21 歲以下歐洲最佳年輕球員，一名球員一輩子只能拿一次。',
            'Europe’s best young player under 21 — a trophy you can only win once.',
            'Meilleur jeune d’Europe de moins de 21 ans : un trophée qui ne se gagne qu’une fois.'
          )
        },
        {
          name: T('科帕奖', '科帕獎', 'Kopa Trophy', 'Trophée Kopa'),
          count: 1,
          gloss: T(
            '《法国足球》颁给年轻球员的奖，评委是历代金球奖得主。',
            '《法國足球》頒給年輕球員的獎，評委是歷代金球獎得主。',
            'France Football’s young-player award, voted by past Ballon d’Or winners.',
            'Le prix du jeune joueur décerné par France Football, voté par les anciens Ballon d’Or.'
          )
        }
      ]
    },

    skills: {
      axes: [
        { id: 'pace', label: T('速度', '速度', 'Pace', 'Vitesse'), value: 97 },
        { id: 'shot', label: T('射门', '射門', 'Shooting', 'Frappe'), value: 94 },
        { id: 'dribble', label: T('盘带', '盤帶', 'Dribbling', 'Dribble'), value: 92 },
        { id: 'pass', label: T('传球', '傳球', 'Passing', 'Passe'), value: 86 },
        { id: 'duel', label: T('对抗', '對抗', 'Duels', 'Duels'), value: 84 },
        { id: 'iq', label: T('比赛阅读', '比賽閱讀', 'Game reading', 'Lecture du jeu'), value: 88 }
      ]
    },

    /* =========================================================
     * 07 名场面
     * ========================================================= */
    moments: [
      {
        year: '2018',
        stage: T('世界杯 · 1/8 决赛 · 对阿根廷', '世界盃 · 16 強 · 對阿根廷', 'World Cup · Round of 16 · vs Argentina', 'Coupe du monde · 8es · Argentine'),
        title: T('奔袭造点 + 梅开二度', '奔襲造點 + 梅開二度', 'A sprint for a penalty, then a brace', 'Une chevauchée, un penalty, un doublé'),
        desc: T('速度震惊世界。', '速度震驚世界。', 'Speed that shocked the world.', 'Une vitesse qui a sidéré le monde.'),
        note: T(
          '19 岁的他在这场球里让世界记住名字：一次从后场启动的长途奔袭换来点球，随后两度破门，法国 4 比 3 淘汰阿根廷。',
          '19 歲的他在這場球裡讓世界記住名字：一次從後場啟動的長途奔襲換來點球，隨後兩度破門，法國 4 比 3 淘汰阿根廷。',
          'Nineteen years old, and he made the world learn his name: a long sprint from deep won a penalty, then he scored twice as France beat Argentina 4-3.',
          'À 19 ans, il a fait connaître son nom au monde : une longue course depuis son camp a obtenu un penalty, puis un doublé, et la France a éliminé l’Argentine 4-3.'
        )
      },
      {
        year: '2021',
        stage: T('欧冠 · 1/8 决赛 · 诺坎普', '歐冠 · 16 強 · 諾坎普', 'Champions League · last 16 · Camp Nou', 'C1 · 8es · Camp Nou'),
        title: T('诺坎普帽子戏法', '諾坎普帽子戲法', 'A hat-trick at the Camp Nou', 'Un triplé au Camp Nou'),
        desc: T('巴萨 1 比 4 巴黎。', '巴薩 1 比 4 巴黎。', 'Barcelona 1-4 Paris.', 'Barça 1-4 Paris.'),
        note: T(
          '欧冠淘汰赛客场戴帽，历史上极少有人做到。那一晚之后，「他只在大法甲刷数据」的说法基本没人再提。',
          '歐冠淘汰賽客場戴帽，歷史上極少有人做到。那一晚之後，「他只在大法甲刷數據」的說法基本沒人再提。',
          'A hat-trick away from home in a European knockout tie is rare company. After that night, the “he only does it in Ligue 1” line stopped being said.',
          'Un triplé à l’extérieur en phase à élimination directe : cercle très fermé. Ce soir-là, la rengaine du « il ne marque qu’en Ligue 1 » s’est arrêtée.'
        )
      },
      {
        year: '2022',
        stage: T('世界杯 · 决赛 · 对阿根廷', '世界盃 · 決賽 · 對阿根廷', 'World Cup · Final · vs Argentina', 'Coupe du monde · Finale · Argentine'),
        title: T('决赛帽子戏法', '決賽帽子戲法', 'A hat-trick in the final', 'Un triplé en finale'),
        desc: T('拿下世界杯金靴。', '拿下世界盃金靴。', 'And the Golden Boot with it.', 'Et le Soulier d’Or avec.'),
        note: T(
          '世界杯决赛帽子戏法极其罕见，他还拿到金靴；但冠军不是法国。强和遗憾，在同一场球里同时成立。',
          '世界盃決賽帽子戲法極其罕見，他還拿到金靴；但冠軍不是法國。強和遺憾，在同一場球裡同時成立。',
          'A hat-trick in a World Cup final is extremely rare, and he took the Golden Boot too — but France did not win. Brilliance and regret, in the same match.',
          'Un triplé en finale de Coupe du monde est rarissime, et il a pris le Soulier d’Or — mais la France n’a pas gagné.'
        )
      },
      {
        year: '2024',
        stage: T('欧洲超级杯 · 皇马首秀', '歐洲超級盃 · 皇馬首秀', 'UEFA Super Cup · Real debut', 'Supercoupe · Première au Real'),
        title: T('第一场就进球', '第一場就進球', 'A goal on the first night', 'But dès le premier soir'),
        desc: T('白色 9 号的第一座奖杯。', '白色 9 號的第一座獎盃。', 'The first trophy in the white 9.', 'Premier trophée avec le 9 blanc.'),
        note: T(
          '第 68 分钟推射破门，2 比 0 亚特兰大。换俱乐部的第一场正式比赛就进球，这种事他做过两次：2017 年的巴黎，2024 年的皇马。',
          '第 68 分鐘推射破門，2 比 0 亞特蘭大。換俱樂部的第一場正式比賽就進球，這種事他做過兩次：2017 年的巴黎，2024 年的皇馬。',
          'A side-footed finish on 68 minutes, 2-0 over Atalanta. He has now scored on his competitive debut for a new club twice: Paris in 2017, Madrid in 2024.',
          'Une frappe du plat du pied à la 68e, 2-0 contre l’Atalanta. Il l’a fait deux fois : Paris en 2017, Madrid en 2024.'
        )
      },
      {
        year: '2026',
        stage: T('世界杯 · 淘汰赛 · 对摩洛哥', '世界盃 · 淘汰賽 · 對摩洛哥', 'World Cup · Knockout · vs Morocco', 'Coupe du monde · Phase finale · Maroc'),
        title: T('兜射破门', '兜射破門', 'Curled into the far corner', 'Enroulé au second poteau'),
        desc: T('继续刷新世界杯总进球纪录。', '繼續刷新世界盃總進球紀錄。', 'The World Cup record keeps moving.', 'Le record du Mondial continue de bouger.'),
        note: T(
          '内切之后用脚内侧兜远角，是他标志性的得分方式之一。这球之后，世界杯历史总进球纪录继续由他改写。',
          '內切之後用腳內側兜遠角，是他標誌性的得分方式之一。這球之後，世界盃歷史總進球紀錄繼續由他改寫。',
          'Cutting inside and curling with the instep into the far corner is one of his signatures. After this one, the all-time World Cup record was his to keep rewriting.',
          'Repiquer et enrouler de l’intérieur du pied au second poteau : l’une de ses signatures.'
        )
      },
      {
        year: '2026',
        stage: T('年度总结 · 三座金靴', '年度總結 · 三座金靴', 'Year in review · three Golden Boots', 'Bilan de l’année · trois Souliers d’Or'),
        title: T('西甲、欧冠、世界杯', '西甲、歐冠、世界盃', 'League, Europe, World Cup', 'Liga, C1, Coupe du monde'),
        desc: T('三座金靴，史无前例。', '三座金靴，史無前例。', 'Three Golden Boots — never done before.', 'Trois Souliers d’Or — du jamais-vu.'),
        note: T(
          '同一自然年拿下联赛、欧冠、世界杯三项金靴，此前没有球员做到。个人荣誉的密度，和球队荣誉的缺口形成了对照。',
          '同一自然年拿下聯賽、歐冠、世界盃三項金靴，此前沒有球員做到。個人榮譽的密度，和球隊榮譽的缺口形成了對照。',
          'League, Champions League and World Cup top scorer in the same calendar year: no player had done it. The density of individual honours sits in contrast with the missing team trophies.',
          'Meilleur buteur du championnat, de la C1 et du Mondial la même année civile : personne ne l’avait fait.'
        )
      }
    ],

    /* =========================================================
     * 08 姆总文化
     * ========================================================= */
    culture: {
      note: T(
        '「姆总」是中文互联网上对姆巴佩的戏称，带一点调侃，也带一点认可；本站沿用它，不含恶意。',
        '「姆總」是中文網路上對姆巴佩的戲稱，帶一點調侃，也帶一點認可；本站沿用它，不含惡意。',
        '“Mu Zong” (roughly “Boss Mu”) is a Chinese-internet nickname for Mbappé — part teasing, part respect. The site uses it without any ill will.',
        '« Mu Zong » (« le patron Mu ») est un surnom venu d’Internet chinois : moitié taquinerie, moitié respect.'
      ),
      items: [
        {
          tag: T('讨论', '討論', 'Debate', 'Débat'),
          quote: T(
            '说他独，但他交出的助攻和关键传球，又总在提醒你他不是只会终结。',
            '說他獨，但他交出的助攻和關鍵傳球，又總在提醒你他不是只會終結。',
            'People call him selfish, yet the assists and key passes keep reminding you he is not only a finisher.',
            'On le dit individualiste, mais ses passes décisives rappellent qu’il ne sait pas seulement finir.'
          )
        },
        {
          tag: T('遗憾', '遺憾', 'Regret', 'Regret'),
          quote: T(
            '2022 决赛帽子戏法没赢，2026 三座金靴也没换来俱乐部冠军——强和遗憾可以同时成立。',
            '2022 決賽帽子戲法沒贏，2026 三座金靴也沒換來俱樂部冠軍——強和遺憾可以同時成立。',
            'A hat-trick in the 2022 final and still no win; three Golden Boots in 2026 and still no club trophy. Brilliance and regret can coexist.',
            'Un triplé en finale 2022 sans victoire, trois Souliers d’Or en 2026 sans titre en club : la performance et le regret peuvent coexister.'
          )
        },
        {
          tag: T('轨迹', '軌跡', 'Path', 'Trajectoire'),
          quote: T(
            '从摩纳哥到巴黎再到皇马，姆总一直在换舞台，速度没换。',
            '從摩納哥到巴黎再到皇馬，姆總一直在換舞台，速度沒換。',
            'Monaco, Paris, Madrid — the stage keeps changing, the speed does not.',
            'Monaco, Paris, Madrid : la scène change, la vitesse non.'
          )
        },
        {
          tag: T('数据', '數據', 'Data', 'Chiffres'),
          quote: T(
            '你可以不喜欢他的选择，但很难否认他的数据。',
            '你可以不喜歡他的選擇，但很難否認他的數據。',
            'You can dislike the choices. The numbers are harder to argue with.',
            'On peut ne pas aimer ses choix. Les chiffres, eux, se discutent mal.'
          )
        }
      ]
    },

    /* =========================================================
     * 10 态度墙
     * ========================================================= */
    wall: {
      tags: [
        {
          id: 'a',
          base: 412,
          label: T('相信他会为皇马拿下欧冠', '相信他會為皇馬拿下歐冠', 'I believe he wins the Champions League with Real Madrid', 'Je crois qu’il gagnera la C1 avec le Real')
        },
        {
          id: 'b',
          base: 389,
          label: T('世界杯 22 球后人难破', '世界盃 22 球後人難破', 'Nobody breaks his 22 World Cup goals', 'Personne ne battra ses 22 buts en Mondial')
        },
        {
          id: 'c',
          base: 506,
          label: T('速度仍是第一信仰', '速度仍是第一信仰', 'Speed is still the first faith', 'La vitesse reste ma religion')
        },
        {
          id: 'd',
          base: 268,
          label: T('姆总，继续进化', '姆總，繼續進化', 'Mu Zong, keep evolving', 'Mu Zong, continue d’évoluer')
        }
      ]
    }
  };

  global.MBAPPE = DATA;
  global.MBAPPE_LANGS = LANGS;
})(window);
