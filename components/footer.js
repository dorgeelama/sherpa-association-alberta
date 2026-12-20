// Shared footer. Relative links work on every page and at subdirectory hosts.
(() => {
 const base = document.body.dataset.page === 'home' ? '' : '../';
 const pages = [["about","About"],["events","Events"],["culture","Culture"],["gallery","Gallery"]];
 const href = id => base + 'pages/' + id + '.html';
 const flag = "<div class=\"flagline\" aria-hidden=\"true\"><i></i><i></i><i></i><i></i><i></i></div>";
 document.querySelector('#footer').innerHTML = flag + '<div class="footer"><div class="container"><div><div class="brand"><strong>CALGARY SHERPA<br>ASSOCIATION</strong></div><p>From the Himalayas to the Rockies. Celebrating our heritage and bringing the Sherpa community together in Calgary, Alberta.</p></div><div><h4>Explore</h4><div class="footer-links">' + pages.map(([id,label]) => '<a href="' + href(id) + '">' + label + '</a>').join('') + '</div></div><div><h4>Get involved</h4><div class="footer-links"><a href="' + href('membership') + '">Become a member</a><a href="' + href('contact') + '">Contact us</a><a href="' + href('events') + '">Discover events</a></div></div></div><div class="footbottom"><span>© ' + new Date().getFullYear() + ' Calgary Sherpa Association</span><span>Website prototype · Draft content & illustrative imagery</span></div></div>';
})();
