function about() {
      alert('인터넷은 혐오표현이 무수히 쏟아진다.\n애써 노력하지 않아도 갈등과 혐오를 끝없이 접한다.\n왜 이렇게까지 서로 물고 뜯고 싸우는지, \n에너지가 남아도는 사람들이 그렇게 많은가?\n나는 이런 인터넷 공간을 하나의 전시장 같다고 생각했다.\n혐오의 전시장 말이다.\n이 프로젝트의 주제는 ‘혐오의 전시장’이다.\n더러운 인터넷 환경을 필터링 없이 가져오고\n추악한 말들을 배경삼아 혐오에 무참히 당한 것들과 \n혐오로 점철된 추악한 이미지를 랜덤하게 전시하게 된다. \n \n이 웹사이트는 커다란 ‘월드 와이드 웹’ 공간 속 \n하나의 장르를 요약한 것과 같다.\n‘혐오와 갈등’ 말이다. \n이런 것들은 쓰레기통에나 들어가야 마땅하다.\n나의 웹사이트 ‘Garbage Waterfall’를 소개한다.');
}

document.addEventListener("DOMContentLoaded", () => {
    const svgs = document.querySelectorAll('[id^="SVG"], #PLUS');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                observer.unobserve(entry.target);
            }
        });
    }, {
        rootMargin: '0px',
        threshold: 0.1
    });

    svgs.forEach(svg => {
        observer.observe(svg);
    });
});
