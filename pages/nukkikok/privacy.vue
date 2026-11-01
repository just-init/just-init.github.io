<template>
  <div class="min-h-screen bg-white dark:bg-gray-900">
    <div class="max-w-3xl mx-auto px-6 py-16">
      <nuxt-link to="/nukkikok" class="text-pink-700 dark:text-pink-300 text-sm hover:underline mb-8 block">← 누끼콕</nuxt-link>
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">개인정보처리방침</h1>
      <p class="text-gray-500 dark:text-gray-400 text-sm mb-10">시행일: 2026년 10월 18일</p>

      <div class="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 leading-relaxed space-y-8">

        <p>딸깍공방(이하 '운영자')은 누끼콕(이하 '서비스') 이용자의 개인정보를 소중히 여기며, 「개인정보 보호법」 등 관련 법령을 지킵니다. 이 방침은 서비스가 어떤 정보를 왜 처리하는지, 이용자가 어떤 권리를 가지는지 알려드립니다.</p>

        <section class="rounded-xl border border-pink-200 bg-pink-50 dark:bg-gray-800 dark:border-gray-700 p-5">
          <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">사진은 운영자에게 보내지 않습니다</h2>
          <p>스티커를 만들기 위해 고른 사진과 그 결과물은 <strong>모두 이용자의 기기 안에서만 처리</strong>됩니다. 피사체 추출, 얼굴 위치 찾기(머리카락 다듬기), 영역 보정은 기기에 내장된 기능과 앱에 포함된 모델로 동작하며, 운영자는 이 사진을 서버로 전송하거나 수집하지 않습니다.</p>
          <p class="mt-2">'내 작업 목록'에서 작업을 이어서 할 수 있도록 작업마다 자른 사진과 편집 내용이 앱 내부 저장공간에 보관되며, 작업을 지우거나 앱을 삭제하면 함께 지워집니다.</p>
          <p class="mt-2" id="device-backup"><strong>기기 백업</strong>: 이용자가 기기 백업(iOS의 iCloud 백업, Android의 Google 백업)을 켜 두면, 앱 내부 저장공간에 있는 작업(자른 사진, 편집 내용, 얼굴 위치 포함)이 이용자 본인 계정의 백업에 포함될 수 있습니다. 그래서 새 기기로 옮겨도 작업 목록을 이어서 쓸 수 있습니다. 이 백업은 Apple·Google이 이용자 계정으로 관리하며 운영자는 접근할 수 없습니다. 백업에서 빼고 싶다면 iOS는 설정 &gt; [이름] &gt; iCloud &gt; 계정 저장 공간 관리 &gt; 백업 &gt; [이 iPhone]에서 누끼콕을 끌 수 있고(메뉴 이름은 iOS 버전에 따라 조금 다를 수 있습니다), Android는 기기의 Google 백업 설정을 따릅니다.</p>
          <p class="mt-2">단, 이용자가 문의하기에 직접 첨부한 사진·동영상은 문의 답변을 위해 서버에 저장됩니다(아래 1항 '문의' 참고).</p>
        </section>

        <section id="face-data" class="scroll-mt-8">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">얼굴 정보 (Face Data)</h2>
          <p>누끼콕은 <strong>'머리카락 다듬기'</strong> 기능을 위해 사진 속 얼굴의 위치를 찾습니다. 이 정보는 아래와 같이 처리합니다.</p>
          <ul class="list-disc pl-5 mt-2 space-y-1">
            <li><strong>처리하는 정보</strong>: 사진에서 얼굴이 있는 사각형 영역의 위치와 크기(x, y, 너비, 높이)만 사용합니다. 얼굴 특징점(눈·코·입의 위치), 얼굴 인식·식별용 데이터(얼굴 템플릿 등), 표정·나이·성별 같은 속성은 만들지 않으며, 사람이 누구인지 식별하지 않습니다.</li>
            <li><strong>처리 방법과 장소</strong>: iOS는 Apple Vision 프레임워크, Android는 Google ML Kit 얼굴 감지 기능으로 <strong>이용자의 기기 안에서만</strong> 처리합니다.</li>
            <li><strong>이용 목적</strong>: 스티커의 머리카락 경계를 다듬을 범위를 정하는 데에만 씁니다. 저장해 둔 작업을 다시 열거나, 작업을 스티커 시트에 넣으려고 스티커를 다시 그릴 때도 같은 목적으로만 씁니다. 광고, 분석, 신원 확인, 기계 학습 모델 학습 등 다른 목적으로는 쓰지 않습니다.</li>
            <li><strong>공유와 전송</strong>: 얼굴 정보는 운영자의 서버로 전송하지 않으며, 운영자를 포함한 누구와도 공유하지 않습니다. 이용 통계와 비정상 종료 로그에도 포함되지 않습니다. 다만 이용자가 기기 백업을 켜 두면 아래와 같이 이용자 본인의 백업에 포함될 수 있습니다.</li>
            <li><strong>보관과 삭제</strong>: 얼굴 정보는 이용자가 '내 작업 목록'에서 작업을 이어서 할 수 있도록 해당 작업과 함께 <strong>앱 내부 저장공간</strong>에 보관합니다. 이용자가 그 작업을 지우거나 앱을 삭제하면 기기에서 함께 지워지며, 운영자는 이 정보에 접근할 수 없습니다.</li>
            <li><strong>기기 백업</strong>: 이용자가 iCloud 백업(iOS)이나 Google 백업(Android)을 켜 두면, 얼굴 정보가 작업과 함께 이용자 본인 계정의 기기 백업에 포함될 수 있습니다. 이 백업은 Apple·Google이 관리하며 운영자는 접근할 수 없습니다. 백업에 남은 사본은 각 사의 백업 정책에 따라 다음 백업 때 바뀌거나, 이용자가 백업을 지우면 삭제됩니다.</li>
          </ul>
          <div class="mt-4 rounded-xl bg-gray-50 dark:bg-gray-800 p-4 text-sm" lang="en">
            <p class="font-semibold text-gray-900 dark:text-white mb-1">Face Data (English)</p>
            <p>NukkiKok detects where faces are in a photo only to power the "Hair refinement" option for stickers.</p>
            <ul class="list-disc pl-5 mt-2 space-y-1">
              <li><strong>What we use</strong>: only the position and size of the rectangle around each face (x, y, width, height). We do not create facial landmarks, face templates, face recognition or identification data, or attributes such as expression, age or gender, and we never identify who a person is.</li>
              <li><strong>How and where</strong>: processed entirely on the user's device, using Apple's Vision framework on iOS and Google ML Kit face detection on Android.</li>
              <li><strong>Use</strong>: solely to decide which area of the sticker's edge to refine as hair, including when a saved work is reopened or a sticker is redrawn to place it on a sticker sheet. Never used for advertising, analytics, identity verification or training machine learning models.</li>
              <li><strong>Sharing</strong>: face data is never sent to our servers and is not shared with us or any third party. It is not included in analytics or crash logs. If the user has turned on device backup, it may be included in the user's own backup as described below.</li>
              <li><strong>Retention and deletion</strong>: so the user can continue a work later from "My works", face data is kept together with that work in the app's private storage on the device. It is deleted from the device when the user deletes that work or the app, and we have no access to it.</li>
              <li><strong>Device backup</strong>: if the user has turned on iCloud Backup (iOS) or Google backup (Android), face data may be included, together with the work, in the device backup in the user's own account. That backup is managed by Apple or Google, and we have no access to it. Copies in a backup are replaced by later backups or deleted when the user deletes the backup, according to Apple's or Google's backup policies.</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">1. 처리하는 개인정보 항목과 목적</h2>
          <div class="overflow-x-auto">
            <table class="w-full text-sm border-collapse">
              <thead>
                <tr class="border-b border-gray-200 dark:border-gray-700 text-left">
                  <th class="py-2 pr-4 font-semibold">구분</th>
                  <th class="py-2 pr-4 font-semibold">항목</th>
                  <th class="py-2 font-semibold">목적</th>
                </tr>
              </thead>
              <tbody class="align-top">
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4 whitespace-nowrap">로그인 (선택)</td>
                  <td class="py-2 pr-4">Google·Apple·카카오 계정의 이메일 주소와 이름(닉네임), 계정 고유 식별자, 로그인 방식, 기기 종류(Android/iOS), 가입·최근 로그인 시각</td>
                  <td class="py-2">로그인한 이용자 확인, 문의 작성과 답변 확인</td>
                </tr>
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4 whitespace-nowrap">유료 상품 구매</td>
                  <td class="py-2 pr-4">상품 ID, 구매 일시, 구매 토큰 등 구매 확인 정보</td>
                  <td class="py-2">구매 확인 및 워터마크 해제·저장권 제공, 구매 복원 (구매 상태는 기기에만 저장하며 계정과 연결하지 않음)</td>
                </tr>
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4 whitespace-nowrap">문의</td>
                  <td class="py-2 pr-4">문의 유형·제목·내용, 이용자가 직접 첨부한 사진·동영상, 계정 식별자, 앱 버전·기기 정보</td>
                  <td class="py-2">문의 확인 및 답변</td>
                </tr>
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4 whitespace-nowrap">광고</td>
                  <td class="py-2 pr-4">광고 식별자(Android 광고 ID / iOS IDFA, 허용한 경우), 기기·앱 정보, IP 주소</td>
                  <td class="py-2">보상형 광고 제공(광고 시청 시 워터마크 1회 해제), 광고 성과 측정, 부정 사용 방지</td>
                </tr>
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4 whitespace-nowrap">이용 통계</td>
                  <td class="py-2 pr-4">앱 인스턴스 ID, 화면 조회, 스티커 저장·구매 시도 등 이용 이벤트, 기기·OS 정보, 대략적 위치(국가·지역)</td>
                  <td class="py-2">서비스 개선 및 오류 파악</td>
                </tr>
                <tr>
                  <td class="py-2 pr-4 whitespace-nowrap">비정상 종료 로그</td>
                  <td class="py-2 pr-4">앱이 비정상 종료되거나 오류가 났을 때의 오류 내용과 발생 위치, 발생 시각, 기기 모델·OS·앱 버전, 앱 설치 식별자</td>
                  <td class="py-2">앱 오류 파악 및 수정</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="mt-3">결제는 Google Play 또는 Apple App Store가 처리하며, 운영자는 카드 번호 등 결제 수단 정보를 받지 않습니다.</p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">2. 보유 및 이용 기간</h2>
          <ul class="list-disc pl-5 space-y-1">
            <li>로그인 계정(이메일, 이름): 계정 삭제 시 즉시 삭제합니다.</li>
            <li>회원 기록(계정 식별자, 로그인 방식, 기기 종류, 가입·최근 로그인·삭제 일시): 계정 삭제 후 다른 정보와 분리해 1년간 보관한 뒤 파기합니다. 탈퇴 전 이용 내역과 문의에 관한 분쟁에 대응하기 위해서입니다.</li>
            <li>문의 내용과 첨부 파일: 문의 처리 후 3년 (「전자상거래 등에서의 소비자보호에 관한 법률」에 따른 소비자 불만·분쟁 처리 기록)</li>
            <li>구매 기록: Google Play·App Store가 각 사의 정책에 따라 보관합니다. 운영자는 구매 기록을 따로 보관하지 않으며, 구매 상태는 이용자의 기기에만 저장됩니다.</li>
            <li>이용 통계: 수집일로부터 최대 14개월</li>
            <li>비정상 종료 로그: 수집일로부터 90일</li>
          </ul>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">3. 개인정보의 제3자 제공</h2>
          <p>운영자는 이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만 법령에 근거가 있거나 수사기관이 법령에 정한 절차에 따라 요청하는 경우는 예외로 합니다.</p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">4. 처리 위탁 및 국외 이전</h2>
          <p>서비스 운영을 위해 아래 업체에 개인정보 처리를 맡기고 있으며, 카카오를 제외한 업체는 정보를 국외에 저장할 수 있습니다. 정보는 서비스 이용 시 네트워크를 통해 전송되며, 위 2항의 기간 또는 위탁 계약 종료 시까지 보관됩니다.</p>
          <div class="overflow-x-auto mt-3">
            <table class="w-full text-sm border-collapse">
              <thead>
                <tr class="border-b border-gray-200 dark:border-gray-700 text-left">
                  <th class="py-2 pr-4 font-semibold">받는 자 (국가)</th>
                  <th class="py-2 pr-4 font-semibold">맡기는 일</th>
                  <th class="py-2 font-semibold">항목</th>
                </tr>
              </thead>
              <tbody class="align-top">
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4">Google LLC (미국)</td>
                  <td class="py-2 pr-4">Firebase 로그인·데이터 저장, Firebase Analytics 이용 통계, Firebase Crashlytics 비정상 종료 로그, AdMob 광고, Google Play 결제</td>
                  <td class="py-2">계정 정보, 문의 내용, 구매 확인 정보, 이용 이벤트, 비정상 종료 로그, 광고 식별자, 기기 정보</td>
                </tr>
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4">Apple Inc. (미국)</td>
                  <td class="py-2 pr-4">Apple 로그인, App Store 결제</td>
                  <td class="py-2">계정 정보, 구매 확인 정보</td>
                </tr>
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4">Kakao Corp. (대한민국)</td>
                  <td class="py-2 pr-4">카카오 로그인</td>
                  <td class="py-2">이용자가 동의한 카카오 계정 정보(이메일, 닉네임), 계정 식별자</td>
                </tr>
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4">Cloudflare, Inc. (미국)</td>
                  <td class="py-2 pr-4">문의 첨부 파일 저장 및 전송</td>
                  <td class="py-2">문의 첨부 사진·동영상</td>
                </tr>
                <tr>
                  <td class="py-2 pr-4">Discord Inc. (미국)</td>
                  <td class="py-2 pr-4">새 문의 접수 알림 (운영자 확인용)</td>
                  <td class="py-2">문의 유형·제목·내용, 기기 정보, 첨부 링크와 첫 번째 사진 미리보기</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="mt-3">국외 이전을 원하지 않으면 로그인·문의 기능을 쓰지 않거나 아래 연락처로 삭제를 요청할 수 있습니다. 다만 이 경우 문의를 남기거나 답변을 받을 수 없습니다. 구매와 구매 복원은 로그인 없이도 이용할 수 있습니다.</p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">5. 광고 식별자와 맞춤형 광고</h2>
          <ul class="list-disc pl-5 space-y-1">
            <li>Android: 설정 &gt; 개인정보 보호 &gt; 광고에서 광고 ID를 재설정하거나 삭제할 수 있습니다.</li>
            <li>iOS: 설정 &gt; 개인정보 보호 및 보안 &gt; 추적에서 앱의 추적 허용 여부를 바꿀 수 있습니다.</li>
          </ul>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">6. 이용자의 권리와 행사 방법</h2>
          <p>이용자는 언제든지 자신의 개인정보 열람, 정정, 삭제, 처리 정지를 요청할 수 있습니다. 계정은 앱의 <strong>내 정보 → 계정 삭제</strong>에서 바로 삭제할 수 있으며, 앱을 쓸 수 없다면 <nuxt-link to="/nukkikok/delete-account" class="text-pink-700 dark:text-pink-300 hover:underline">계정 삭제 요청 페이지</nuxt-link>의 안내에 따라 이메일로 신청할 수 있습니다. 법령에 따라 보관해야 하는 정보는 해당 기간이 지난 뒤 파기합니다.</p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">7. 아동의 개인정보</h2>
          <p>서비스는 만 14세 미만 아동의 계정 생성을 목적으로 하지 않습니다. 만 14세 미만 아동의 개인정보가 법정대리인 동의 없이 수집된 사실을 알게 되면 즉시 삭제합니다. 이용자가 스티커로 만드는 아이 사진은 위에서 설명한 대로 기기 안에서 처리하며, 운영자에게 보내지 않습니다.</p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">8. 개인정보의 파기</h2>
          <p>보유 기간이 끝나거나 처리 목적을 달성한 개인정보는 지체 없이 파기합니다. 전자 파일은 복구할 수 없는 방법으로 삭제합니다.</p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">9. 안전성 확보 조치</h2>
          <p>전송 구간 암호화(HTTPS), 접근 권한 최소화, 로그인한 이용자 본인만 자신의 문의에 접근할 수 있도록 하는 접근 통제를 적용하고 있습니다.</p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">10. 개인정보 보호책임자</h2>
          <ul class="list-none space-y-1">
            <li>운영자: 딸깍공방</li>
            <li>이메일: <a href="mailto:justinit.service@gmail.com" class="text-pink-700 dark:text-pink-300 hover:underline">justinit.service@gmail.com</a></li>
          </ul>
          <p class="mt-3">개인정보 침해에 대한 신고나 상담은 개인정보침해신고센터(privacy.kisa.or.kr, 국번 없이 118) 또는 개인정보분쟁조정위원회(www.kopico.go.kr, 1833-6972)에 문의할 수 있습니다.</p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">11. 방침의 변경</h2>
          <p>이 방침이 바뀌면 시행 7일 전부터 이 페이지와 앱을 통해 알려드립니다.</p>
        </section>

      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NukkiKokPrivacy',
  head() {
    return { title: '개인정보처리방침 - 누끼콕' }
  },
}
</script>
