const cards = [
  {
    name: "水晶玉婦人",
    keyword: "本音・直感・心の奥",
    messages: {
      today: "今日は、少しだけ静かな時間を持ってください。\n外側の声よりも、胸の奥で小さく光る感覚のほうが、あなたに近い真実を知っています。",
      work: "仕事について映っているのは、成果そのものよりも「どんな気持ちで続けられるか」です。\n無理に急がず、自分の光が濁らない選択を見てください。",
      love: "相手の心を読む前に、まず自分の心を映してみましょう。\n本当に欲しいのは答えではなく、安心していられる関係かもしれません。",
      money: "お金は流れです。\n不安で握りしめるより、どこから入り、どこへ出ていくと心地よいかを眺めてみてください。",
      life: "今のあなたは、まだ言葉にならない未来の入口にいます。\n見えないから間違いなのではありません。水晶の霧が晴れる前の時間です。"
    }
  },
  {
    name: "鍵のメイド",
    keyword: "扉・選択・可能性",
    messages: {
      today: "今日は小さな扉をひとつ開ける日です。\n大きな決断でなくて構いません。いつもと違う道、違う言葉、違う一歩を選んでみてください。",
      work: "仕事には、まだ開けていない扉があるようです。\n今の場所を変えることだけが鍵ではありません。関わり方を変えることも、立派な鍵です。",
      love: "心の扉は、外からこじ開けるものではありません。\nあなたが安心していれば、相手も少しずつ鍵を見せてくれるでしょう。",
      money: "収入の鍵は、すでに持っているものの中にあります。\n得意なこと、続けてきたこと、誰かに喜ばれたことを見直してみてください。",
      life: "人生の扉は一枚ではありません。\n閉じた扉の前で立ち尽くすより、横にある小さな入口に気づいてください。"
    }
  },
  {
    name: "砂時計紳士",
    keyword: "タイミング・熟成・待つ力",
    messages: {
      today: "今日は、急がないことが力になります。\n砂が落ちる音を聞くように、物事が整う時間を信じてください。",
      work: "仕事の流れは、今すぐ結果を求めるよりも、積み重ねを育てる時期です。\n焦りは砂を乱します。一定のリズムを守りましょう。",
      love: "関係には熟す時間があります。\n急いで答えを出すより、相手の言葉と行動がそろうまで、静かに見ていてください。",
      money: "お金については、短期の不安より長い流れを見るとよさそうです。\n今は土台を整える時間。小さな管理が未来の安心になります。",
      life: "人生には、動く時間と待つ時間があります。\n今の停滞は失敗ではなく、次の流れへ向けた砂の反転かもしれません。"
    }
  },
  {
    name: "本伯爵",
    keyword: "知恵・記録・物語",
    messages: {
      today: "今日のあなたに必要なのは、経験を一冊の本のように読み直すことです。\n過去の失敗だと思っていたページに、今使える知恵が眠っています。",
      work: "仕事では、記録することが味方になります。\n感覚だけで進めず、気づいたことを書き残すと、次の作戦が見えてきます。",
      love: "相手との物語を、まだ途中の章として見てください。\n一場面だけで結末を決めなくても大丈夫です。",
      money: "お金については、数字を物語として読むこと。\n何に使うと元気になり、何に使うと不安が増えるのか、そこにヒントがあります。",
      life: "あなたの人生は、まだ書きかけの本です。\n次の章のタイトルを、今日はひとつ考えてみてください。"
    }
  }
];

const drawBtn = document.getElementById("drawBtn");
const againBtn = document.getElementById("againBtn");
const result = document.getElementById("result");
const cardName = document.getElementById("cardName");
const message = document.getElementById("message");

function drawCard() {
  const theme = document.getElementById("theme").value;
  const question = document.getElementById("question").value.trim();
  const card = cards[Math.floor(Math.random() * cards.length)];

  cardName.textContent = `${card.name}｜${card.keyword}`;

  const intro = question
    ? `「${question}」について、水晶に問いを映しました。\n\n`
    : "";

  message.textContent =
    intro +
    `水晶玉婦人が静かに微笑みます。\n\n` +
    `「今日、あなたの前に現れたのは、${card.name}。\n\n${card.messages[theme]}\n\n……答えを決めるのは、いつでもあなた自身です。」`;

  result.classList.remove("hidden");
  result.scrollIntoView({ behavior: "smooth", block: "start" });
}

drawBtn.addEventListener("click", drawCard);
againBtn.addEventListener("click", drawCard);
