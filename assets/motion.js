function update() {
  var y =
    window.scrollY; /* scrollY = scroll（滚动）+ Y（纵轴）→ 已经往下滚了多少像素 */
  var h =
    window.innerHeight; /* inner（内部）+ Height（高度）→ 浏览器窗口内部的可视高度，不含工具栏 */
  var p = Math.min(Math.max(y / h - 0.2, 0) / 0.6, 1);
  /* Math.min=Math（数学工具箱+min（minimum，最小值）→ 把两个数丢进去，挑小的那个吐出来。*/
  /* 减掉 0.2 → 0.2 屏之前的滚动量全变成负数，Math.max 把它们都拉回 0。*/
  /* 把 0.2 到 0.8 这一段（长 0.6）拉成 0 到 1。p = (当前位置 - 起点) / (终点 - 起点)*/
  document.documentElement.style.setProperty(
    "--p",
    p.toFixed(3),
  ); /* ← 这行是整段的开关 */
}
window.addEventListener(
  "scroll",
  update,
); /* 听 scroll 事件。听到之后干什么？跑 update 每滚一下就跑一次 update */
update(); /* 打开页面先跑一次，不然初始状态不对,不加会：F5 刷新，浏览器会把滚动位置恢复到原处。 */
