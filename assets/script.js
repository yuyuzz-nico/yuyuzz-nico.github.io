// ============================================================
// 这个文件管两件事：① 点按钮换一句话 ② 输入框问答
// 注释写在代码上方而不是行尾，是为了不被编辑器的自动格式化折成三行
// ============================================================

// ===== 第 1 块：点一下按钮，换掉一句话 =====

// const = constant（常量）的缩写：赋值之后不能再改的量。
//   你已经见过 var，区别在这里——var 允许中途改，const 不许。
// getElementById = get（取得）+ Element（元素）+ By（通过）+ Id（标识）
//   → 通过 id 把那个元素抓出来。对照 index.html：<button id="switch-btn"> 就是这里的 "switch-btn"。
//   前面那个 document 你已经会了（= 整个网页）。
const btn = document.getElementById("switch-btn");

// 同一套路：抓 id 叫 switch-line 的元素，它是用来装那句被换掉的话的容器。
const line = document.getElementById("switch-line");

// addEventListener 你已经在 motion.js 见过（挂监听器）。
//   "click" = 点击事件——这次听的不是滚动，是点击。
//   第二个参数 function () { ... } 是一段没有名字的函数，术语叫回调函数：
//   意思是「先存着，等点击发生了再执行」。所以它不带括号。
btn.addEventListener("click", function () {
  // textContent = text（文本）+ Content（内容）→ 元素内部的纯文字。
  //   在这里赋值，等于把里面原来的字整段换成新的。
  line.textContent = "被你点到了。";
  // 这个 }); 收的是两样东西：函数那个 { 和 addEventListener 的 (。
});

// ===== 第 2 块：输入框问答 =====

// input = 输入框，指页面上那个文本框。
const input = document.getElementById("ask-input");

// Btn 是 button（按钮）的口语缩写，写代码时常见。
const askBtn = document.getElementById("ask-btn");

// answer = 回答，指显示回复的那一行文字。
const answer = document.getElementById("answer-line");

// 给提问按钮挂监听器：点下去就跑下面这个大函数。
askBtn.addEventListener("click", function () {
  // .value = 值 → 输入框此刻填着的那串字。
  //   注意分家：文本框（input）取内容用 value，普通文字元素取内容用 textContent（上面刚用过）。
  const said = input.value;

  // console = 控制台，就是 F12 里那个面板；log = 日志。
  //   → 在控制台打一行字给你自己看，用户看不见。写代码时靠这个检查「到底读到了什么」。
  //   这里的 + 不是加法，是把前后两段文字拼起来（只要有一边是文字，就是拼接）。
  console.log("用户说：" + said);

  // === 是「严格相等」：三个等号，比两个等号更严（不会偷偷把类型转来转去）。
  // "" 是一对空引号 = 空字符串，意思是一个字都没输入。
  // if / else if / else 读作「如果 / 否则如果 / 否则」，从上往下挨个试，第一个中的就执行，后面的不再看。
  if (said === "") {
    answer.textContent = "你什么都没说。";
  }
  // 下面这一长串 else if 全是同一个套路，只看两个新词：
  //   includes = include（包含）+ s → 「这段文字里含不含括号里那几个字」，返回真或假
  //   || = 或者（键盘上 Shift + 回车上面那个反斜杠键）→ 左右两个条件有一个成立就算成立
  else if (said.includes("你是谁") || said.includes("介绍")) {
    answer.textContent = "我是nico，一个在医院做数据分析的人，正在学写网页。";
  } else if (said.includes("会什么") || said.includes("技能")) {
    answer.textContent = "nico会做报表，会看数据，正在学着会写网页。";
  } else if (said.includes("在学什么") || said.includes("学习")) {
    answer.textContent = "HTML、CSS、JavaScript，一条龙，刚学会让页面回话。";
  } else if (said.includes("厉害") || said.includes("棒")) {
    answer.textContent = "谢谢，nico听到了，尾巴翘起来了。";
  } else if (said.includes("笨") || said.includes("傻")) {
    answer.textContent = "你才笨，我只是缓存还没刷新。";
  } else if (said.includes("再见") || said.includes("拜拜")) {
    answer.textContent = "慢走，F5 之前我都在。";
  } else if (said.includes("天气") || said.includes("温度")) {
    answer.textContent = "nico不太会看天气，建议你去查查。";
  } else if (said.includes("你好")) {
    answer.textContent = "你好呀，欢迎来玩。";
  }
  // else = 否则。前面所有条件一个都没中，才轮到它。它后面不跟条件，所以没有括号。
  else {
    answer.textContent = "nico收到你的话了：" + said;
  }
});
