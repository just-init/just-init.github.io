<template>
  <div class="nk-root">
    <!-- Hero -->
    <header class="nk-hero">
      <div class="nk-hero__text">
        <span class="nk-badge nk-fade-1">✦ 포토네임스티커 만들기 앱</span>
        <h1 class="nk-hero__title nk-fade-2">포토네임스티커,<br>집에서 <span class="nk-pink-mark">직접</span> 만들어요</h1>
        <p class="nk-hero__sub nk-fade-3">아기 얼굴 사진 한 장이면 끝. Cosunnae가 얼굴만 콕 따서<br class="nk-br-pc">이름을 넣은 A4 네임스티커 시트로 만들어 드려요.</p>
        <div class="nk-hero__cta nk-fade-4">
          <a :href="appStoreUrl" class="nk-btn nk-btn--primary" target="_blank" rel="noopener">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path :d="appleIcon"/></svg>
            App Store
          </a>
          <a :href="playUrl" class="nk-btn nk-btn--primary" target="_blank" rel="noopener">
            <svg width="18" height="18" viewBox="0 0 40 40" aria-hidden="true"><path d="M19.7,19.2L4.3,35.3c0.5,1.7,2.1,3,4,3c0.8,0,1.5-0.2,2.1-0.6l17.4-9.9L19.7,19.2z" fill="#EA4335"/><path d="M35.3,16.4l-7.5-4.3l-8.4,7.4l8.5,8.3l7.5-4.2c1.3-0.7,2.2-2.1,2.2-3.6C37.5,18.5,36.6,17.1,35.3,16.4z" fill="#FBBC04"/><path d="M4.3,4.7C4.2,5,4.2,5.4,4.2,5.8v28.5c0,0.4,0,0.7,0.1,1.1l16-15.7L4.3,4.7z" fill="#4285F4"/><path d="M19.8,20l8-7.9L10.5,2.3C9.9,1.9,9.1,1.7,8.3,1.7c-1.9,0-3.6,1.3-4,3L19.8,20z" fill="#34A853"/></svg>
            Google Play
          </a>
        </div>
      </div>
      <div class="nk-hero__visual nk-fade-3">
        <div class="nk-sheet">
          <img src="/cosunnae/name-sheet.webp" alt="아기 얼굴과 이름을 넣은 포토네임스티커 A4 시트" class="nk-sheet__img" width="562" height="656" />
        </div>
      </div>
    </header>

    <main>
      <!-- Why -->
      <section class="nk-section">
        <div class="nk-why reveal">
          <span class="nk-label">WHY PHOTO NAME STICKER</span>
          <h2 class="nk-section__title">글을 몰라도 내 물건은<br>내 얼굴로 찾아요</h2>
          <p class="nk-why__desc">
            어린이집에 처음 가는 아이는 아직 이름을 읽지 못해요. 물병, 수저통, 가방에 얼굴이 들어간
            네임스티커를 붙여 두면 아이가 자기 물건을 스스로 알아보고 챙겨요.
            선생님도 한눈에 누구 물건인지 알 수 있어요.
          </p>
        </div>
      </section>

      <!-- Steps -->
      <section id="how" class="nk-section">
        <div class="nk-section__head reveal">
          <span class="nk-label">HOW TO MAKE</span>
          <h2 class="nk-section__title">얼굴 네임스티커 만드는 법</h2>
        </div>
        <ol class="nk-steps">
          <li class="nk-step reveal">
            <div class="nk-step__img nk-step__img--photo">
              <img src="/cosunnae/original.webp" alt="네임스티커로 만들 아기 사진" loading="lazy" />
            </div>
            <span class="nk-step__num">1</span>
            <h3 class="nk-step__title">사진 고르기</h3>
            <p class="nk-step__desc">앨범에서 얼굴이 잘 나온 사진을 골라요. 기울어진 얼굴은 '똑바로'로 바로 세워요.</p>
          </li>
          <li class="nk-step reveal">
            <div class="nk-step__img nk-checker">
              <img src="/cosunnae/sticker.webp" alt="배경을 지우고 얼굴만 남긴 사진" loading="lazy" />
            </div>
            <span class="nk-step__num">2</span>
            <h3 class="nk-step__title">자동으로 얼굴만 콕</h3>
            <p class="nk-step__desc">'자동' 한 번이면 배경 제거, 색감 보정, 볼터치까지 끝나요. 얼굴·머리카락·귀만 매끈하게 남겨요.</p>
          </li>
          <li class="nk-step reveal">
            <div class="nk-step__img nk-step__img--sheet">
              <img src="/cosunnae/name-sheet.webp" alt="이름을 넣어 완성한 얼굴 네임스티커 시트" loading="lazy" />
            </div>
            <span class="nk-step__num">3</span>
            <h3 class="nk-step__title">이름 넣고 시트로 인쇄</h3>
            <p class="nk-step__desc">이름과 글씨체를 고르면 A4 스티커 시트가 완성돼요. 집 프린터로 바로 뽑을 수 있어요.</p>
          </li>
        </ol>
      </section>

      <!-- Layouts -->
      <section class="nk-section">
        <div class="nk-section__head reveal">
          <span class="nk-label">LAYOUTS</span>
          <h2 class="nk-section__title">쓰임에 맞게 고르는 시트 3종</h2>
          <p class="nk-section__sub">모두 A4 한 장 기준이에요. A6 크기로 작게 시험 인쇄할 수도 있어요.</p>
        </div>
        <div class="nk-layouts">
          <div class="nk-layout reveal">
            <span class="nk-layout__type">A타입</span>
            <h3 class="nk-layout__title">가로형 이름표 100개</h3>
            <p class="nk-layout__desc">작은 얼굴과 이름이 나란히. 색연필, 크레파스, 수저처럼 좁은 곳에 딱 맞아요.</p>
          </div>
          <div class="nk-layout reveal">
            <span class="nk-layout__type">B타입</span>
            <h3 class="nk-layout__title">얼굴형 36개</h3>
            <p class="nk-layout__desc">얼굴 모양대로 오린 큰 스티커 아래 이름을 넣어요. 물병, 가방, 사물함에 잘 보여요.</p>
          </div>
          <div class="nk-layout nk-layout--accent reveal">
            <span class="nk-layout__type">C타입</span>
            <h3 class="nk-layout__title">얼굴 24개 + 이름표 42개</h3>
            <p class="nk-layout__desc">큰 얼굴형과 가로형을 한 장에. 어린이집 준비물 전체에 붙이기 좋은 혼합형이에요.</p>
          </div>
        </div>
      </section>

      <!-- Compare -->
      <section class="nk-section">
        <div class="nk-section__head reveal">
          <span class="nk-label">DIY vs ORDER</span>
          <h2 class="nk-section__title">주문제작 대신 직접 만들면</h2>
        </div>
        <div class="nk-compare reveal">
          <table class="nk-table">
            <thead>
              <tr>
                <th scope="col"></th>
                <th scope="col">주문제작 네임스티커</th>
                <th scope="col" class="nk-table__ours">Cosunnae로 직접</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">받기까지</th>
                <td>시안 1~3일 + 배송</td>
                <td class="nk-table__ours">만들자마자 집에서 인쇄</td>
              </tr>
              <tr>
                <th scope="row">시안 수정</th>
                <td>보통 1번, 글씨체 고정</td>
                <td class="nk-table__ours">마음에 들 때까지, 글씨체도 골라요</td>
              </tr>
              <tr>
                <th scope="row">사진 보내기</th>
                <td>판매자에게 원본 사진 전송</td>
                <td class="nk-table__ours">집에서 만들 때는 사진을 보내지 않아요</td>
              </tr>
              <tr>
                <th scope="row">다시 만들기</th>
                <td>아이가 클 때마다 새로 주문</td>
                <td class="nk-table__ours">새 사진으로 언제든 다시</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Privacy + features -->
      <section class="nk-section">
        <div class="nk-section__head reveal">
          <span class="nk-label">FEATURES</span>
          <h2 class="nk-section__title">아이 사진이라 더 꼼꼼하게</h2>
        </div>
        <div class="nk-features">
          <div class="nk-feature nk-feature--accent reveal">
            <span class="nk-feature__icon">🔒</span>
            <h3 class="nk-feature__title">누끼도 시트도 내 폰 안에서 만들어요</h3>
            <p class="nk-feature__desc">누끼 따기부터 시트 만들기까지 모두 기기 안에서 이뤄져요. 시트를 공유하거나, 실물 스티커를 주문하거나, 문의에 첨부할 때만 사진을 서버로 보내요.</p>
          </div>
          <div class="nk-feature reveal">
            <span class="nk-feature__icon">💇</span>
            <h3 class="nk-feature__title">머리카락까지 매끈하게</h3>
            <p class="nk-feature__desc">얼굴을 알아보고 머리카락과 귀 경계를 자연스럽게 정리해요. 튀어나온 곳은 둥글게 다듬어요.</p>
          </div>
          <div class="nk-feature reveal">
            <span class="nk-feature__icon">🌸</span>
            <h3 class="nk-feature__title">볼터치와 흰 테두리</h3>
            <p class="nk-feature__desc">볼터치를 자동으로 찍고, 오리기 쉬운 흰 테두리를 둘러요. 얼굴 밝기에 맞춰 색감도 환하게 보정해요.</p>
          </div>
          <div class="nk-feature reveal">
            <span class="nk-feature__icon">🖨️</span>
            <h3 class="nk-feature__title">집 프린터도, 인쇄소도</h3>
            <p class="nk-feature__desc">집 프린터용은 오릴 선이 그려진 이미지로, 인쇄소용은 칼선이 들어간 PDF로 내보내요.</p>
          </div>
        </div>
      </section>

      <!-- Where -->
      <section class="nk-section">
        <div class="nk-section__head reveal">
          <span class="nk-label">WHERE TO STICK</span>
          <h2 class="nk-section__title">어린이집 준비물 어디에나</h2>
        </div>
        <ul class="nk-chips reveal">
          <li>물병</li><li>수저통</li><li>식판</li><li>칫솔·양치컵</li><li>가방</li><li>신발</li>
          <li>기저귀</li><li>낮잠 이불</li><li>색연필·크레파스</li><li>사물함</li><li>장난감</li>
        </ul>
        <p class="nk-chips__note reveal">돌·생일 답례품이나 입학 선물로도 좋아요.</p>
      </section>

      <!-- Print tips -->
      <section class="nk-section">
        <div class="nk-section__head reveal">
          <span class="nk-label">PRINT TIPS</span>
          <h2 class="nk-section__title">예쁘게 뽑는 인쇄 팁</h2>
        </div>
        <ol class="nk-tips reveal">
          <li><strong>흰색 스티커 용지</strong>를 쓰세요. 투명 용지는 일반 프린터가 흰색을 찍지 못해 흰 테두리와 이름표 바탕이 사라져요.</li>
          <li>집 프린터로 뽑을 때는 인쇄 설정에서 <strong>프린터 품질을 '최상'</strong>으로 맞춰 주세요. 얼굴과 머리카락이 훨씬 선명하게 나와요.</li>          <li>오릴 때는 흰 테두리를 따라 가위로 오리거나, 커팅기를 쓰면 훨씬 빨라요.</li>
          <li>굴곡이 심한 곳은 끝이 들뜰 수 있어요. 위에 투명 테이프를 한 번 더 붙이면 오래가요.</li>
        </ol>
      </section>

      <!-- FAQ -->
      <section class="nk-section">
        <div class="nk-section__head reveal">
          <span class="nk-label">FAQ</span>
          <h2 class="nk-section__title">자주 묻는 질문</h2>
        </div>
        <div class="nk-faq">
          <details v-for="faq in faqs" :key="faq.q" class="nk-faq__item reveal">
            <summary class="nk-faq__q">{{ faq.q }}</summary>
            <p class="nk-faq__a">{{ faq.a }}</p>
          </details>
        </div>
      </section>
    </main>

    <!-- CTA Bottom -->
    <section class="nk-cta reveal">
      <h2 class="nk-cta__title">오늘 밤, 포토네임스티커 완성</h2>
      <p class="nk-cta__sub">무료로 받아서 만들고, <strong>스티커는 워터마크 없이</strong> 저장해요.</p>
      <div class="nk-cta__btn">
        <a :href="appStoreUrl" class="nk-btn nk-btn--primary" target="_blank" rel="noopener">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path :d="appleIcon"/></svg>
          App Store
        </a>
        <a :href="playUrl" class="nk-btn nk-btn--primary" target="_blank" rel="noopener">
          <svg width="18" height="18" viewBox="0 0 40 40" aria-hidden="true"><path d="M19.7,19.2L4.3,35.3c0.5,1.7,2.1,3,4,3c0.8,0,1.5-0.2,2.1-0.6l17.4-9.9L19.7,19.2z" fill="#EA4335"/><path d="M35.3,16.4l-7.5-4.3l-8.4,7.4l8.5,8.3l7.5-4.2c1.3-0.7,2.2-2.1,2.2-3.6C37.5,18.5,36.6,17.1,35.3,16.4z" fill="#FBBC04"/><path d="M4.3,4.7C4.2,5,4.2,5.4,4.2,5.8v28.5c0,0.4,0,0.7,0.1,1.1l16-15.7L4.3,4.7z" fill="#4285F4"/><path d="M19.8,20l8-7.9L10.5,2.3C9.9,1.9,9.1,1.7,8.3,1.7c-1.9,0-3.6,1.3-4,3L19.8,20z" fill="#34A853"/></svg>
          Google Play
        </a>
      </div>
    </section>

    <!-- Footer -->
    <footer class="nk-footer">
      <span>© 2026 딸깍공방</span>
      <div class="nk-footer__links">
        <nuxt-link to="/cosunnae/privacy">개인정보처리방침</nuxt-link>
        <span>·</span>
        <nuxt-link to="/cosunnae/terms">이용약관</nuxt-link>
        <span>·</span>
        <nuxt-link to="/cosunnae/refund">교환·환불 규정</nuxt-link>
        <span>·</span>
        <nuxt-link to="/cosunnae/delete-account">계정 삭제</nuxt-link>
        <span>·</span>
        <a href="mailto:justinit.service@gmail.com">문의</a>
      </div>
    </footer>
  </div>
</template>

<script>
// 포토네임스티커 키워드를 노리는 Cosunnae 랜딩.
const SITE_URL = 'https://just-init.github.io/cosunnae'
const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.brenin.nukkikok'
const APP_STORE_URL = 'https://apps.apple.com/kr/app/id6818822346'
const APPLE_ICON = 'M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z'
const TITLE = '포토네임스티커 직접 만들기 - 아기 얼굴 네임스티커 앱 Cosunnae'
const DESCRIPTION = '아기 얼굴 사진 한 장으로 포토네임스티커를 직접 만들어요. 자동 누끼, 이름·글씨체 선택, 바로 인쇄할 수 있는 A4 시트 파일까지. 누끼와 시트는 폰 안에서 만들어요. 어린이집 이름스티커 준비를 오늘 끝내세요.'

export default {
  name: 'CosunnaePage',
  data() {
    return {
      playUrl: PLAY_URL,
      appStoreUrl: APP_STORE_URL,
      appleIcon: APPLE_ICON,
      faqs: [
        {
          q: '포토네임스티커를 직접 만들려면 무엇이 필요한가요?',
          a: 'Cosunnae 앱과 아이 얼굴이 잘 나온 사진만 있으면 시트 파일이 완성돼요. 인쇄하려면 스티커 용지와 프린터가 필요하고, 프린터가 없으면 파일을 인쇄소에 맡기면 돼요.',
        },
        {
          q: '어떤 파일로 저장되나요?',
          a: '집 프린터용은 흰 바탕에 오릴 선이 그려진 이미지로, 인쇄소용은 칼선이 들어간 PDF로 내보내요. A4와 A6 크기 중에서 고를 수 있어요.',
        },
        {
          q: '얼마인가요?',
          a: '받아서 만들고 스티커를 저장하는 건 무료예요. 스티커 시트는 워터마크를 넣어 무료로 내보낼 수 있고, 워터마크를 빼는 유료 상품은 앱에서 가격을 확인할 수 있어요.',
        },
        {
          q: '아이 사진이 서버에 올라가나요?',
          a: '스티커를 만들 때는 올라가지 않아요. 배경 제거와 시트 만들기는 모두 휴대폰 안에서 처리해요. 시트를 다른 사람에게 공유하거나, 실물 스티커를 주문하거나, 문의에 사진을 첨부할 때만 서버로 보내요. 실물 스티커를 주문하면 제작에 필요한 시트 그림과 원본 사진을 보내고, 배송이 끝나고 30일 뒤에 지워요.',
        },
        {
          q: '스티커는 몇 개나 들어가나요?',
          a: 'A4 한 장에 가로형 이름표 100개, 얼굴형 36개, 또는 얼굴 24개와 이름표 42개를 섞어 넣을 수 있어요.',
        },
      ],
    }
  },
  head() {
    const jsonLd = [
      {
        '@context': 'https://schema.org',
        '@type': 'MobileApplication',
        name: 'Cosunnae',
        operatingSystem: 'iOS, Android',
        applicationCategory: 'PhotographyApplication',
        description: DESCRIPTION,
        url: SITE_URL,
        sameAs: [APP_STORE_URL, PLAY_URL],
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' },
        publisher: { '@type': 'Organization', name: '딸깍공방' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: '포토네임스티커 직접 만드는 법',
        step: [
          { '@type': 'HowToStep', name: '사진 고르기', text: '앨범에서 아이 얼굴이 잘 나온 사진을 골라요.' },
          { '@type': 'HowToStep', name: '자동으로 얼굴만 따기', text: '자동 버튼으로 배경 제거, 색감 보정, 볼터치를 한 번에 해요.' },
          { '@type': 'HowToStep', name: '이름 넣고 시트로 인쇄', text: '이름과 글씨체를 골라 A4 스티커 시트로 내보내고 스티커 용지에 인쇄해요.' },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: this.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: { '@type': 'Answer', text: faq.a },
        })),
      },
    ]
    return {
      title: TITLE,
      meta: [
        { hid: 'description', name: 'description', content: DESCRIPTION },
        { hid: 'keywords', name: 'keywords', content: '포토네임스티커, 얼굴 네임스티커, 사진 네임스티커, 아기 얼굴 스티커, 어린이집 네임스티커, 이름스티커 만들기' },
        { hid: 'og:type', property: 'og:type', content: 'website' },
        { hid: 'og:site_name', property: 'og:site_name', content: 'Cosunnae' },
        { hid: 'og:title', property: 'og:title', content: TITLE },
        { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
        { hid: 'og:url', property: 'og:url', content: SITE_URL },
        { hid: 'og:image', property: 'og:image', content: `${SITE_URL}/name-sheet.webp` },
        { hid: 'og:locale', property: 'og:locale', content: 'ko_KR' },
        { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [{ hid: 'canonical', rel: 'canonical', href: SITE_URL }],
      script: [{ hid: 'ld-json', type: 'application/ld+json', json: jsonLd }],
    }
  },
  mounted() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
  },
}
</script>

<style scoped>
/* ── Base ─────────────────────────────────────────────── */
.nk-root {
  --ink: #111111;
  --ink-soft: #55534F;
  --ink-mute: #8A8781;
  --paper: #FFFFFF;
  --cream: #FBFAF7;
  --checker: #E9E7E2;
  --line: #ECEAE5;
  --pink: #FFC2D1;
  --pink-soft: #FFF4F7;
  --pink-deep: #C2406A;

  min-height: 100vh;
  background: var(--paper);
  color: var(--ink);
  font-family: 'Pretendard', 'Noto Sans KR', -apple-system, BlinkMacSystemFont, sans-serif;
  -webkit-font-smoothing: antialiased;
  word-break: keep-all;
  overflow-x: hidden;
}

/* 투명 배경을 뜻하는 바둑판 (앱 아이콘과 같은 색) */
.nk-checker {
  background-color: var(--cream);
  background-image:
    linear-gradient(45deg, var(--checker) 25%, transparent 25%),
    linear-gradient(-45deg, var(--checker) 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, var(--checker) 75%),
    linear-gradient(-45deg, transparent 75%, var(--checker) 75%);
  background-size: 24px 24px;
  background-position: 0 0, 0 12px, 12px -12px, -12px 0;
}

/* ── Hero ─────────────────────────────────────────────── */
.nk-hero {
  max-width: 1100px;
  margin: 0 auto;
  padding: 88px 32px 96px;
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 56px;
  align-items: center;
}
.nk-hero__text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 24px;
}
.nk-badge {
  display: inline-flex;
  padding: 7px 16px;
  border-radius: 999px;
  background: var(--pink);
  color: var(--ink);
  font-size: 13px;
  font-weight: 700;
}
.nk-hero__title {
  font-size: clamp(2.3rem, 5.6vw, 4rem);
  font-weight: 800;
  line-height: 1.14;
  letter-spacing: -0.04em;
  margin: 0;
}
.nk-pink-mark {
  background: linear-gradient(transparent 58%, var(--pink) 58%, var(--pink) 92%, transparent 92%);
  padding: 0 4px;
}
.nk-hero__sub {
  font-size: clamp(1rem, 2.2vw, 1.15rem);
  line-height: 1.75;
  color: var(--ink-soft);
  margin: 0;
}
.nk-hero__cta {
  margin-top: 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.nk-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 26px;
  border-radius: 999px;
  font-size: 15px;
  font-weight: 700;
  text-decoration: none;
}
.nk-btn--primary {
  background: var(--ink);
  color: #fff;
  transition: transform 0.2s, box-shadow 0.2s;
}
.nk-btn--primary:hover {
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(17, 17, 17, 0.18);
}

.nk-hero__visual {
  display: flex;
  justify-content: center;
}
.nk-sheet {
  width: min(100%, 400px);
  padding: 14px;
  border-radius: 20px;
  background: #fff;
  border: 1px solid var(--line);
  box-shadow: 0 24px 48px rgba(17, 17, 17, 0.12);
  transform: rotate(2deg);
}
.nk-sheet__img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 8px;
}

/* ── Sections ─────────────────────────────────────────── */
.nk-section {
  max-width: 1100px;
  margin: 0 auto;
  padding: 56px 32px;
}
.nk-section__head { margin-bottom: 40px; }
.nk-label {
  display: block;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.15em;
  color: var(--pink-deep);
  margin-bottom: 12px;
}
.nk-section__title {
  font-size: clamp(1.7rem, 3.6vw, 2.4rem);
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.03em;
  margin: 0;
}
.nk-section__sub {
  font-size: 15px;
  color: var(--ink-soft);
  margin: 12px 0 0;
}

/* ── Why ──────────────────────────────────────────────── */
.nk-why {
  padding: 48px;
  border-radius: 32px;
  background: var(--pink-soft);
  border: 1px solid var(--pink);
}
.nk-why__desc {
  max-width: 640px;
  font-size: 17px;
  line-height: 1.8;
  color: var(--ink-soft);
  margin: 20px 0 0;
}

/* ── Steps ────────────────────────────────────────────── */
.nk-steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
.nk-step { position: relative; }
.nk-step__img {
  aspect-ratio: 3 / 4;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid var(--line);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
}
.nk-step__img img {
  display: block;
  max-width: 84%;
  max-height: 84%;
  object-fit: contain;
}
.nk-step__img--photo img,
.nk-step__img--sheet img {
  max-width: 100%;
  max-height: 100%;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.nk-step__img--sheet img { object-position: top; }
.nk-step__num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--ink);
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 12px;
}
.nk-step__title {
  font-size: 19px;
  font-weight: 700;
  margin: 0 0 6px;
}
.nk-step__desc {
  font-size: 15px;
  line-height: 1.65;
  color: var(--ink-soft);
  margin: 0;
}

/* ── Layouts ──────────────────────────────────────────── */
.nk-layouts {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.nk-layout {
  padding: 28px;
  border-radius: 24px;
  border: 1px solid var(--line);
  background: var(--cream);
}
.nk-layout--accent {
  background: var(--pink-soft);
  border-color: var(--pink);
}
.nk-layout__type {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background: var(--ink);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 14px;
}
.nk-layout__title {
  font-size: 18px;
  font-weight: 700;
  margin: 0 0 8px;
}
.nk-layout__desc {
  font-size: 15px;
  line-height: 1.7;
  color: var(--ink-soft);
  margin: 0;
}

/* ── Compare ──────────────────────────────────────────── */
.nk-compare { overflow-x: auto; }
.nk-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 15px;
}
.nk-table th,
.nk-table td {
  padding: 18px 16px;
  border-bottom: 1px solid var(--line);
  text-align: left;
  vertical-align: top;
  line-height: 1.6;
}
.nk-table thead th {
  font-size: 13px;
  color: var(--ink-mute);
  font-weight: 700;
}
.nk-table tbody th {
  width: 22%;
  font-weight: 700;
  color: var(--ink);
}
.nk-table td { color: var(--ink-soft); }
.nk-table .nk-table__ours {
  background: var(--pink-soft);
  color: var(--ink);
  font-weight: 700;
}
.nk-table thead .nk-table__ours { color: var(--pink-deep); }

/* ── Features ─────────────────────────────────────────── */
.nk-features {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
.nk-feature {
  padding: 28px;
  border-radius: 24px;
  background: var(--cream);
  border: 1px solid var(--line);
}
.nk-feature--accent {
  background: var(--pink-soft);
  border-color: var(--pink);
}
.nk-feature__icon {
  display: block;
  font-size: 26px;
  margin-bottom: 14px;
}
.nk-feature__title {
  font-size: 18px;
  font-weight: 700;
  margin: 0 0 8px;
}
.nk-feature__desc {
  font-size: 15px;
  line-height: 1.7;
  color: var(--ink-soft);
  margin: 0;
}

/* ── Where ────────────────────────────────────────────── */
.nk-chips {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.nk-chips li {
  padding: 10px 18px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--cream);
  font-size: 15px;
  font-weight: 500;
}
.nk-chips__note {
  font-size: 15px;
  line-height: 1.7;
  color: var(--ink-soft);
  margin: 24px 0 0;
}

/* ── Tips ─────────────────────────────────────────────── */
.nk-tips {
  margin: 0;
  padding-left: 20px;
  display: grid;
  gap: 14px;
}
.nk-tips li {
  font-size: 16px;
  line-height: 1.75;
  color: var(--ink-soft);
  padding-left: 4px;
}
.nk-tips strong { color: var(--ink); }

/* ── FAQ ──────────────────────────────────────────────── */
.nk-faq {
  display: grid;
  gap: 12px;
}
.nk-faq__item {
  border: 1px solid var(--line);
  border-radius: 20px;
  background: var(--paper);
  padding: 0 24px;
}
.nk-faq__item[open] { background: var(--cream); }
.nk-faq__q {
  list-style: none;
  cursor: pointer;
  padding: 20px 28px 20px 0;
  font-size: 16px;
  font-weight: 700;
  position: relative;
}
.nk-faq__q::-webkit-details-marker { display: none; }
.nk-faq__q::after {
  content: '+';
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  font-size: 22px;
  font-weight: 400;
  color: var(--pink-deep);
}
.nk-faq__item[open] .nk-faq__q::after { content: '–'; }
.nk-faq__a {
  font-size: 15px;
  line-height: 1.75;
  color: var(--ink-soft);
  margin: 0 0 20px;
}

/* ── CTA ──────────────────────────────────────────────── */
.nk-cta {
  max-width: 1100px;
  margin: 40px auto 0;
  padding: 80px 32px 96px;
  text-align: center;
}
.nk-cta__title {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  margin: 0 0 12px;
}
.nk-cta__sub {
  font-size: 16px;
  color: var(--ink-soft);
  margin: 0 0 32px;
}
.nk-cta__sub strong {
  color: var(--ink);
  background: linear-gradient(transparent 58%, var(--pink) 58%, var(--pink) 92%, transparent 92%);
  padding: 0 2px;
}
.nk-cta__btn {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}

/* ── Footer ───────────────────────────────────────────── */
.nk-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding: 28px 32px;
  border-top: 1px solid var(--line);
  font-size: 12px;
  color: var(--ink-mute);
}
.nk-footer__links {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.nk-footer__links a {
  color: var(--ink-mute);
  text-decoration: none;
  transition: color 0.2s;
}
.nk-footer__links a:hover { color: var(--pink-deep); }

/* ── Motion ───────────────────────────────────────────── */
.reveal {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.reveal.revealed {
  opacity: 1;
  transform: translateY(0);
}
.nk-fade-1 { animation: nkFadeUp 0.7s 0.1s both ease; }
.nk-fade-2 { animation: nkFadeUp 0.7s 0.25s both ease; }
.nk-fade-3 { animation: nkFadeUp 0.7s 0.4s both ease; }
.nk-fade-4 { animation: nkFadeUp 0.7s 0.55s both ease; }

@keyframes nkFadeUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .nk-fade-1, .nk-fade-2, .nk-fade-3, .nk-fade-4 { animation: none; }
  .reveal { opacity: 1; transform: none; transition: none; }
}

/* ── Mobile ───────────────────────────────────────────── */
@media (max-width: 768px) {
  .nk-br-pc { display: none; }
  .nk-hero {
    grid-template-columns: 1fr;
    padding: 48px 20px 64px;
    gap: 48px;
  }
  .nk-sheet { width: min(100%, 320px); }
  .nk-section { padding: 40px 20px; }
  .nk-why { padding: 32px 24px; border-radius: 24px; }
  .nk-steps { grid-template-columns: 1fr; gap: 40px; }
  .nk-step__img { max-width: 360px; }
  .nk-layouts,
  .nk-features { grid-template-columns: 1fr; }
  .nk-table th,
  .nk-table td { padding: 14px 10px; font-size: 14px; }
  .nk-table tbody th { white-space: nowrap; }
  .nk-faq__item { padding: 0 18px; }
  .nk-cta { padding: 56px 20px 72px; }
  .nk-footer { flex-direction: column; align-items: flex-start; padding: 24px 20px; }
}
</style>
