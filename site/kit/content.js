/* All words of the site, English first, Chinese second. */
window.NF_CONFIG = {
  sealedOffers: true      // the sample "sealed offers" section. false = it disappears from every page
};
window.NF_CONTENT = {
  works: [{ id: 'cloak' }, { id: 'caped' }, { id: 'flight' }, { id: 'beat' }],
  sample: { closes: '2027-04-30T00:00:00Z' },
  /* loop = the silent film that moves on the page, file = the whole film with sound (opens on a click) */
  films: {
    night: { file: 'film-night.mp4', loop: 'page-night.mp4', poster: 'film-night.webp' },
    wave: { file: '../../../films/web/6-wave.mp4', loop: 'page-wave.mp4', poster: 'film-wave.webp' },
    wings: { file: '../../../films/web/7-wings.mp4', loop: 'page-wings.mp4', poster: 'film-wings.webp' },
    lava: { file: '../../../films/web/8-lava.mp4', loop: 'page-lava.mp4', poster: 'film-lava.webp' },
    white: { file: '../../../films/web/3-ink.mp4', loop: 'page-white.mp4', poster: 'film-white.webp' },
    fire: { file: '../../../films/web/4-fire.mp4', loop: 'page-fire.mp4', poster: 'film-fire.webp' },
    light: { file: '../../../films/web/1-light.mp4', loop: 'page-light.mp4', poster: 'film-light.webp' },
    rain: { file: '../../../films/web/2-rain-flow.mp4', loop: 'page-rain.mp4', poster: 'film-rain.webp', wide: true },
    desert: { file: '../../../films/web/5-desert.mp4', loop: 'loop-desert.mp4', loopPoster: 'loop-desert.webp', poster: 'film-desert.webp', wide: true }
  },
  t: {
    'page.home': ['Nickson Fong, bronze sculptures', 'Nickson Fong 青銅雕塑'],
    'page.cloak': ['The Cloak, Nickson Fong', '斗篷，Nickson Fong'],

    'nav.works': ['Works', '作品'], 'nav.films': ['Films', '影片'], 'nav.making': ['Making', '製作'], 'nav.artist': ['The artist', '藝術家'], 'nav.home': ['All works', '全部作品'],
    'cta.view': ['Request a private viewing', '預約私人看作品'], 'cta.short': ['Request', '預約'], 'cta.film': ['Play with sound', '播放，有聲音'], 'cta.work': ['See the work', '看這件作品'], 'cta.ask': ['Ask to see it', '預約看這件'],
    'ui.close': ['Close', '關閉'], 'ui.back': ['Back', '上一步'], 'ui.scroll': ['Scroll', '往下捲'], 'ui.menu': ['Main', '主選單'],

    'hero.line': ['Bronze sculptures by Nickson&nbsp;Fong', 'Nickson&nbsp;Fong 的青銅雕塑'],
    'hero.cast': ['Cast in Thailand, 2016 to 2017.', '2016 到 2017 年在泰國鑄造。'],
    'hero.kind': ['Bronze sculptures', '青銅雕塑'], 'hero.both': ['Bronze sculptures, cast in&nbsp;Thailand, 2016 to 2017', '青銅雕塑，2016&nbsp;到&nbsp;2017&nbsp;年<wbr>在泰國鑄造'],
    'hero.series': ['Ink Heroes', 'Ink Heroes'],

    /* Nickson's own words, from the text he wrote on 28 December 2026 */
    'say.ink': ['“The obstacles I carried in my mind never looked clear or gentle. They looked like thick, black ink.”', '「我心裡的阻礙，<wbr>從來不是<wbr>清澈溫柔的樣子。<wbr>它們看起來<wbr>像又濃又黑的墨。」'],
    'say.not1': ['Not perfection,', '不是完美，'], 'say.not2': ['not invincibility,', '不是刀槍不入，'], 'say.rise': ['but the grace of rising anyway.', '而是仍然站起來的<wbr>那份優雅。'],
    'say.breath': ['“a figure suspended in a single breath of time as it rises out of the unknown and claims its own form”', '「一個人停在一口氣的時間裡，從未知中升起，長出自己的形狀」'],
    'say.soft': ['“soft yet unyielding, vulnerable yet unbroken”', '「柔軟，卻不屈服；脆弱，卻沒有碎」'],
    'say.by': ['Nickson Fong', 'Nickson Fong'],

    'works.title': ['Four works in bronze', '四件青銅作品'],
    'work.cloak.name': ['The Cloak', '斗篷'], 'work.cloak.text': ['A standing figure, head bowed. The cloak runs down like ink and splashes where it meets the ground.', '一個低頭站著的人。斗篷像墨一樣往下流，碰到地面就濺開。'],
    'work.caped.name': ['The Caped Figure', '披風人'], 'work.caped.text': ['Taller than the artist. The pale blue-grey is patina, a colour made on the metal itself.', '比藝術家本人還高。淡淡的藍灰色不是漆，是直接在金屬上做出來的顏色。'],
    'work.flight.name': ['In Flight', '飛行'], 'work.flight.text': ['The body leans into the wind and the cloak becomes the wing. One stem of bronze holds it up.', '身體迎著風，斗篷變成翅膀，整件只靠一根銅柱撐著。'],
    'work.beat.name': ['One Wingbeat', '一次拍翅'], 'work.beat.text': ['Seven bronzes, seven positions of one wingbeat. Look along the row and they fly, the way drawings do in animation.', '七座銅雕，是同一次拍翅的七個瞬間。順著看過去，牠就飛起來了，和動畫的原理一樣。'],

    'tips.title': ['The tips are bare bronze.', '尖端露出<wbr>銅的本色。'], 'tips.text': ['Everything else is dark patina, made with chemicals and a torch. The points are polished by hand until the metal shines gold.', '其他地方的深色，是用化學藥水和火燒做出來的。尖端用手工拋光，直到金屬亮出金色。'],

    'make.title': ['One figure, four stages', '同一尊，四個階段'], 'make.lead': ['The same sculpture, photographed at each stage.', '同一件作品，每個階段各拍一張。'],
    'make.1': ['Model', '模型'], 'make.1.text': ['The full-size model.', '和成品一樣大的模型。'],
    'make.2': ['Shell', '外殼'], 'make.2.text': ['Coated in a hard shell, with channels for the molten metal.', '包上一層硬殼，留出讓銅水流進去的通道。'],
    'make.3': ['Bronze', '青銅'], 'make.3.text': ['Fresh bronze shines like gold.', '剛鑄好的青銅，亮得像金子。'],
    'make.4': ['Patina', '上色'], 'make.4.text': ['Chemicals and a torch turn it dark.', '用化學藥水和火，把它燒成深色。'],
    'make.torch': ['The colour goes on with a brush and a torch.', '顏色是用刷子<wbr>和火做上去的。'], 'make.torch.text': ['The brush carries chemicals, not paint. Heat makes them react with the bronze.', '刷子上沾的是化學藥水，不是漆；火的熱度讓藥水和青銅起反應。'],

    'heat.1': ['Liquid for a moment.', '只有一瞬間<wbr>是液體。'], 'heat.2': ['Bronze forever.', '之後永遠<wbr>是青銅。'],
    'films.title': ['Films', '影片'],
    'film.white': ['Out of the ink', '從墨裡站起來'], 'film.night': ['Made in “Ink”', 'Made in “Ink”'], 'film.wave': ['The wave', '墨浪'], 'film.wings': ['Wings of gold', '金色的翅膀'], 'film.lava': ['Molten', '熔岩'], 'film.fire': ['Through fire', '穿過火'], 'film.light': ['Held in light', '停在光裡'], 'film.rain': ['One moment', '一瞬間'], 'film.desert': ['Still standing', '還站著'],

    'beat.hint': ['Move across the bronze', '在銅雕上左右滑'], 'beat.big': ['Seven bronzes.<br>One wingbeat.', '七座銅雕，<br>一次拍翅。'],

    'artist.title': ['Nickson Fong', 'Nickson Fong'], 'artist.text': ['He grew up in Singapore, pulled towards comics and cinema in a place that had little room for them. He became an animator, and spent years making figures move. In bronze he makes them stop.', '他在新加坡長大，被漫畫和電影吸引，身邊卻沒什麼空間給這些東西。後來他成了動畫師，花了很多年讓角色動起來；在青銅裡，他讓他們停下來。'],
    'artist.award': ['Technical Achievement Award, 2013, Pose Space Deformation, with J.P. Lewis and Matt Cordner', 'Technical Achievement Award，2013 年，Pose Space Deformation，與 J.P. Lewis、Matt Cordner 共同獲得'],
    'artist.sign': ['Signed in the metal, 2017', '簽名直接刻在金屬上，2017'],

    'view.title': ['Stand in front of it.', '親自站到<wbr>它面前。'], 'view.text': ['The bronzes are in Palm Desert, California. Viewings are private, by appointment, in person or on a video call.', '作品在美國加州 Palm Desert。私人預約，可以到現場看，也可以用視訊看。'],
    'view.place': ['Palm Desert, California', '美國加州 Palm Desert'],

    'look.a': ['Look A, Ink', '風格 A 黑墨'], 'look.b': ['Look B, Foundry', '風格 B 熔銅'], 'look.c': ['Look C, Daylight', '風格 C 白天'], 'look.all': ['All looks and films', '全部的風格和影片'],
    'foot.draft': ['Draft, December 2026. Not for publication.', '草稿，2026 年 12 月。請不要轉載。'], 'foot.copy': ['© Nickson Fong', '© Nickson Fong'],

    /* the sculpture page */
    'cloak.lead': ['Head bowed, no arms to be seen, the whole body given over to the cloak. From the front it stands like a mountain. From the side it is a man looking down.', '低著頭，看不見手臂，整個身體都交給了斗篷。正面看像一座山，側面看是一個低頭的人。'],
    'cloak.walk': ['Walk around it', '繞著它看'], 'cloak.shadow': ['Lit from the side, it throws a second figure on the wall.', '光從側面打過來，牆上會多出另一個人。'],
    'cloak.colour': ['The colour changes with the light', '顏色會<wbr>跟著光變'], 'cloak.colour.text': ['Black from across the room. Up close, under a strong light, the patina turns green and brown.', '隔著房間看是黑的；靠近、打上強光，會透出綠色和棕色。'],
    'cloak.tips': ['It ends in gold.', '末端是金色。'], 'cloak.tips.text': ['Where the cloak splashes up from the ground, each point is polished back to bare bronze.', '斗篷碰到地面濺起來的地方，每一個尖端都拋光到露出青銅的本色。'],
    'fact.title': ['The bronze', '這件銅雕'], 'fact.material': ['Material', '材質'], 'fact.material.v': ['Cast bronze with chemical patina, polished tips', '鑄造青銅，化學著色，尖端拋光'], 'fact.year': ['Made', '年份'], 'fact.year.v': ['Designed from 2015, cast 2016 to 2017', '2015 年開始設計，2016 到 2017 年鑄造'], 'fact.place': ['Cast in', '鑄造地'], 'fact.place.v': ['Thailand', '泰國'], 'fact.see': ['Where to see it', '在哪裡看'], 'fact.see.v': ['Palm Desert, California, by appointment', '美國加州 Palm Desert，需要預約'],
    'fact.more': ['Dimensions, edition and price are given in person.', '尺寸、限量數和價格，當面說明。'],
    'next.title': ['The other works', '其他作品'],

    /* sealed offers, sample only */
    'offer.tag': ['Sample only. Not open.', '示範畫面，還沒開放'], 'offer.title': ['Sealed offers', '密封出價'], 'offer.body': ['One cast, one closing date. Every offer stays sealed until that day. Then the highest one takes it.', '一件作品，一個截止日。所有出價到那天才打開，最高的人得到它。'],
    'offer.work': ['Work', '作品'], 'offer.closes': ['Closes', '截止日'], 'offer.left': ['Time left', '還剩'], 'offer.days': ['# days', '# 天'], 'offer.amount': ['Your offer', '你的出價'], 'offer.send': ['Seal my offer', '密封送出'], 'offer.none': ['This is a sample. No offer was recorded.', '這是示範，沒有送出任何出價。'],

    /* request a viewing */
    'ask.step': ['Step # of 3', '第 # 步，共 3 步'], 'ask.which': ['Which work would you like to see?', '你想看哪一件？'], 'ask.all': ['All of them', '全部都看'],
    'ask.how': ['How would you like to see it?', '你想怎麼看？'], 'ask.person': ['In person', '到現場看'], 'ask.person.sub': ['Palm Desert, California', '美國加州 Palm Desert'], 'ask.video': ['On a video call', '用視訊看'], 'ask.video.sub': ['A live walk around the bronze', '即時帶你繞著銅雕走一圈'],
    'ask.where': ['Where can we reach you?', '怎麼聯絡你？'], 'ask.name': ['Your name', '你的名字'], 'ask.name.bad': ['Please add your name', '請填名字'], 'ask.email': ['Email', '電子郵件'], 'ask.email.bad': ['Please add a working email', '請填可以收信的電子郵件'], 'ask.note': ['Anything we should know (optional)', '想先告訴我們的事（可以不填）'], 'ask.send': ['Send request', '送出'],
    'ask.done': ['Thank you.', '謝謝你。'], 'ask.done.sub': ['We will write to you to set a day and a time.', '我們會寫信和你約時間。'], 'ask.draft': ['Draft site: nothing was sent.', '這是草稿網站，什麼都沒有真的送出。'], 'ask.return': ['Back to the works', '回到作品']
  }
};
