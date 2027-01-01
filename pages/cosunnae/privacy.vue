<template>
  <div class="min-h-screen bg-white dark:bg-gray-900">
    <div class="max-w-3xl mx-auto px-6 py-16">
      <nuxt-link to="/cosunnae" class="text-pink-700 dark:text-pink-300 text-sm hover:underline mb-8 block">← Cosunnae</nuxt-link>
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">개인정보처리방침</h1>
      <p class="text-gray-500 dark:text-gray-400 text-sm mb-3">시행일: 2027년 1월 9일</p>
      <p class="text-gray-500 dark:text-gray-400 text-sm mb-10">월간 구독과 실물 스티커 주문에 관한 내용을 더했습니다. 시행일 전까지는 2027년 1월 1일 시행 방침을 적용합니다.</p>

      <div class="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 leading-relaxed space-y-8">

        <p>딸깍공방(이하 '운영자')은 Cosunnae(꼬순내스튜디오, 이전 이름 누끼콕, 이하 '서비스') 이용자의 개인정보를 소중히 여기며, 「개인정보 보호법」 등 관련 법령을 지킵니다. 이 방침은 서비스가 어떤 정보를 왜 처리하는지, 이용자가 어떤 권리를 가지는지 알려드립니다.</p>

        <section class="rounded-xl border border-pink-200 bg-pink-50 dark:bg-gray-800 dark:border-gray-700 p-5">
          <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">사진은 이용자가 공유·주문하거나 문의에 첨부할 때만 서버로 보냅니다</h2>
          <p>스티커를 만들기 위해 고른 사진과 그 결과물은 <strong>이용자의 기기 안에서 처리</strong>됩니다. 피사체 추출, 얼굴 위치 찾기(머리카락 다듬기), 영역 보정은 기기에 내장된 기능과 앱에 포함된 모델로 동작하며, 이 작업을 위해 사진을 서버로 보내지 않습니다.</p>
          <p class="mt-2">'내 작업 목록'에서 작업을 이어서 할 수 있도록 작업마다 원본 사진, 자른 사진, 편집 내용이 앱 내부 저장공간에 보관되며, 작업을 지우거나 앱을 삭제하면 함께 지워집니다.</p>
          <p class="mt-2" id="device-backup"><strong>기기 백업</strong>: 이용자가 기기 백업(iOS의 iCloud 백업, Android의 Google 백업)을 켜 두면, 앱 내부 저장공간에 있는 작업(원본 사진, 자른 사진, 편집 내용, 얼굴 위치 포함)이 이용자 본인 계정의 백업에 포함될 수 있습니다. 그래서 새 기기로 옮겨도 작업 목록을 이어서 쓸 수 있습니다. 이 백업은 Apple·Google이 이용자 계정으로 관리하며 운영자는 접근할 수 없습니다. 백업에서 빼고 싶다면 iOS는 설정 &gt; [이름] &gt; iCloud &gt; 계정 저장 공간 관리 &gt; 백업 &gt; [이 iPhone]에서 Cosunnae를 끌 수 있고(메뉴 이름은 iOS 버전에 따라 조금 다를 수 있습니다), Android는 기기의 Google 백업 설정을 따릅니다.</p>
          <p class="mt-2">다만 이용자가 <a href="#sheet-sharing" class="text-pink-700 dark:text-pink-300 hover:underline">스티커 시트를 공유</a>하면 그 시트에 쓴 사진이, <a href="#print-order" class="text-pink-700 dark:text-pink-300 hover:underline">실물 스티커를 주문</a>하면 인쇄할 시트의 그림과 그 시트에 쓴 원본 사진이, 문의하기나 주문의 문제 신고에 사진·동영상을 첨부하면 그 파일이 서버로 전송되어 저장됩니다.</p>
        </section>

        <section id="sheet-sharing" class="scroll-mt-8">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">스티커 시트 공유</h2>
          <p>로그인한 이용자는 스티커 시트를 다른 사람의 이메일로 공유할 수 있습니다. 공유하지 않은 시트와 사진은 공유 서버로 보내지 않습니다.</p>
          <ul class="list-disc pl-5 mt-2 space-y-1">
            <li><strong>서버로 보내는 것</strong>: 공유한 시트와 미리보기 그림, 시트에 쓴 작업(원본 사진, 자른 사진, 편집 내용, 사진 속 얼굴의 위치)</li>
            <li><strong>받는 사람에게 보이는 것</strong>: 위 내용과 시트 이름, 보낸 사람의 이름과 확인된 이메일 주소, 보낸 날짜. 앱의 초대장 알림에는 시트의 미리보기 그림과 이름, 보낸 사람 정보, 날짜만 보이고, 나머지는 수락한 뒤에 전달됩니다.</li>
            <li><strong>볼 수 있는 사람</strong>: 초대받은 이메일로 로그인한 사람, 또는 초대 링크를 열어 먼저 수락한 한 사람. 링크를 전달하면 다른 사람이 수락할 수 있으니 주의해 주세요.</li>
            <li><strong>자동 반영</strong>: 공유 중인 시트를 고치면 바뀐 내용이 서버로 전송되어 받는 사람에게도 전달됩니다.</li>
            <li><strong>보관과 삭제</strong>: 공유가 끝날 때까지 보관하고, 끝나면 서버에서 지체 없이 삭제합니다. 보낸 사람이 공유를 그만하거나, 공유 중인 시트를 삭제하거나, 계정을 삭제하거나, 초대받은 사람이 모두 거절 또는 삭제하면 공유가 끝납니다. 연결 문제 등으로 초대를 마치지 못한 채 서버에 올라간 시트는 계정을 삭제하거나 아래 연락처로 삭제를 요청하면 지웁니다.</li>
            <li><strong>받은 사람의 기기에 남는 것</strong>: 공유가 끝나면 받은 시트는 받는 사람의 앱이 서버와 연결될 때 지워집니다. 받는 사람이 그 전에 복제하거나 파일로 내보낸 것은 남을 수 있으며, 운영자가 지울 수 없습니다.</li>
          </ul>
          <p class="mt-3">다른 사람이 나온 사진은 그 사람(만 14세 미만 아동은 법정대리인)의 동의를 받고 공유해 주세요.</p>
        </section>

        <section id="print-order" class="scroll-mt-8">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">실물 스티커 주문</h2>
          <p>실물 스티커는 꼬순내스티커(이하 '판매자')가 직접 인쇄·재단해 판매하고 보내 드립니다. 주문에 필요한 개인정보는 판매자가 수집해 이용하며, 운영자는 판매자에게서 주문 접수와 저장 시스템 운영을 맡아 처리합니다. 주문하지 않으면 아래 정보를 받지 않습니다.</p>
          <ul class="list-disc pl-5 mt-2 space-y-1">
            <li><strong>서버로 보내는 것</strong>: 받는 분의 이름·휴대폰 번호·주소·배송 메모, 인쇄할 시트의 그림(PDF)과 주문 내역에 보여 줄 작은 그림, 시트에 쓴 원본 사진, 주문한 상품과 수량·금액. 원본 사진은 편집하기 전 사진 전체라 잘라 낸 배경과 함께 찍힌 사람도 들어 있으며, 배경 제거를 다시 하거나 색을 보정해 제작하는 데만 씁니다. 촬영 위치 등 사진 파일에 적힌 정보(EXIF)는 빼고 보냅니다. 얼굴 위치 정보는 보내지 않습니다.</li>
            <li><strong>결제</strong>: 카드 번호 등 결제 수단 정보는 결제 대행사(나이스정보통신㈜, 서비스명 나이스페이)의 결제창에 직접 입력하며, 운영자와 판매자는 받지 않습니다. 결제 수단 이름, 금액, 승인 시각, 거래 번호 같은 결제 결과만 받습니다.</li>
            <li><strong>홍보 사용 (선택)</strong>: 따로 동의한 주문만 스티커 시트와 시트에 쓴 사진을 판매자와 운영자의 스토어·SNS·앱 소개 등 홍보물에 씁니다. 얼굴과 시트에 적은 이름이 공개될 수 있습니다. 동의하지 않아도 주문할 수 있고, 판매자에게 연락해 언제든 철회할 수 있습니다.</li>
            <li><strong>주문 취소</strong>: 취소할 때 고르거나 직접 적은 사유를 받습니다.</li>
            <li><strong>주소 찾기</strong>: 주소를 찾을 때 입력한 검색어는 카카오 우편번호 서비스로 전송됩니다.</li>
            <li><strong>문제 신고</strong>: 인쇄 불량·파손 등을 신고하면 신고 내용과 첨부한 사진을 받습니다.</li>
            <li><strong>기기에 저장하는 것</strong>: 주문서에 적은 받는 분의 이름·휴대폰 번호·주소·배송 메모는 다음에 다시 채울 수 있게 기기에도 저장합니다. 이 저장본은 서버로 보내지 않으며, 주문서에서 내용을 지우거나 앱을 삭제하면 지워집니다. 계정을 삭제해도 기기에는 남으며, 기기 백업을 켜 두면 이용자 본인의 백업에 포함될 수 있습니다.</li>
            <li><strong>볼 수 있는 사람</strong>: 주문한 본인과 주문을 처리하는 담당자. 결제·배송·주소 찾기 등에 필요한 정보는 아래 4항의 업체에 전달됩니다.</li>
          </ul>
          <p class="mt-3">다른 사람이 나온 사진은 그 사람(만 14세 미만 아동은 법정대리인)의 동의를 받고 주문해 주세요. 받는 분이 다른 사람이면 그분에게도 정보가 쓰인다는 점을 알려 주세요.</p>
        </section>

        <section id="face-data" class="scroll-mt-8">
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">얼굴 정보 (Face Data)</h2>
          <p>Cosunnae는 <strong>'머리카락 다듬기'</strong> 기능을 위해 사진 속 얼굴의 위치를 찾습니다. 이 정보는 아래와 같이 처리합니다.</p>
          <ul class="list-disc pl-5 mt-2 space-y-1">
            <li><strong>처리하는 정보</strong>: 사진에서 얼굴이 있는 사각형 영역의 위치와 크기(x, y, 너비, 높이)만 사용합니다. 얼굴 특징점(눈·코·입의 위치), 얼굴 인식·식별용 데이터(얼굴 템플릿 등), 표정·나이·성별 같은 속성은 만들지 않으며, 사람이 누구인지 식별하지 않습니다.</li>
            <li><strong>처리 방법과 장소</strong>: iOS는 Apple Vision 프레임워크, Android는 Google ML Kit 얼굴 감지 기능으로 <strong>이용자의 기기 안에서만</strong> 얼굴 위치를 찾습니다.</li>
            <li><strong>이용 목적</strong>: 스티커의 머리카락 경계를 다듬을 범위를 정하는 데에만 씁니다. 저장해 둔 작업을 다시 열거나, 작업을 스티커 시트에 넣으려고 스티커를 다시 그릴 때, 공유받은 시트의 스티커를 다시 그릴 때도 같은 목적으로만 씁니다. 광고, 분석, 신원 확인, 기계 학습 모델 학습 등 다른 목적으로는 쓰지 않습니다.</li>
            <li><strong>공유와 전송</strong>: <strong>이용자가 스티커 시트를 공유할 때만</strong>, 그 시트에 쓴 사진의 얼굴 위치와 크기가 작업 내용의 일부로 운영자의 서버(Cloudflare)에 전송되고 받는 사람에게 전달됩니다. 공유하지 않으면 서버로 전송하지 않습니다. 실물 스티커를 주문할 때는 완성된 시트 그림과 시트에 쓴 원본 사진을 보내며, 얼굴 위치와 크기는 보내지 않습니다. 이용 통계와 비정상 종료 로그에는 포함하지 않습니다. 이용자가 기기 백업을 켜 두면 아래와 같이 이용자 본인의 백업에 포함될 수 있습니다.</li>
            <li><strong>보관과 삭제</strong>: 얼굴 정보는 이용자가 '내 작업 목록'에서 작업을 이어서 할 수 있도록 해당 작업과 함께 <strong>앱 내부 저장공간</strong>에 보관합니다. 이용자가 그 작업을 지우거나 앱을 삭제하면 기기에서 함께 지워집니다. 공유로 서버에 저장된 얼굴 정보는 공유한 사진과 함께 보관하고 함께 삭제합니다(위 '스티커 시트 공유' 참고).</li>
            <li><strong>기기 백업</strong>: 이용자가 iCloud 백업(iOS)이나 Google 백업(Android)을 켜 두면, 얼굴 정보가 작업과 함께 이용자 본인 계정의 기기 백업에 포함될 수 있습니다. 이 백업은 Apple·Google이 관리하며 운영자는 접근할 수 없습니다. 백업에 남은 사본은 각 사의 백업 정책에 따라 다음 백업 때 바뀌거나, 이용자가 백업을 지우면 삭제됩니다.</li>
          </ul>
          <div class="mt-4 rounded-xl bg-gray-50 dark:bg-gray-800 p-4 text-sm" lang="en">
            <p class="font-semibold text-gray-900 dark:text-white mb-1">Face Data (English)</p>
            <p>Cosunnae (formerly NukkiKok) detects where faces are in a photo only to power the "Hair refinement" option for stickers.</p>
            <ul class="list-disc pl-5 mt-2 space-y-1">
              <li><strong>What we use</strong>: only the position and size of the rectangle around each face (x, y, width, height). We do not create facial landmarks, face templates, face recognition or identification data, or attributes such as expression, age or gender, and we never identify who a person is.</li>
              <li><strong>How and where</strong>: detected entirely on the user's device, using Apple's Vision framework on iOS and Google ML Kit face detection on Android.</li>
              <li><strong>Use</strong>: solely to decide which area of the sticker's edge to refine as hair, including when a saved work is reopened or a sticker is redrawn to place it on a sticker sheet, or when a sheet shared by another user is redrawn. Never used for advertising, analytics, identity verification or training machine learning models.</li>
              <li><strong>Sharing</strong>: <strong>only when the user chooses to share a sticker sheet</strong>, the position and size of faces in the photos used in that sheet are sent to our server (hosted by Cloudflare) as part of the work and delivered to the person who accepts the invitation. If the user does not share a sheet, face data is never sent to our server. When the user orders printed stickers, the finished sheet artwork and the original photos used in it are sent; the position and size of faces are not. It is not included in analytics or crash logs. If the user has turned on device backup, it may be included in the user's own backup as described below.</li>
              <li><strong>Retention and deletion</strong>: so the user can continue a work later from "My works", face data is kept together with that work in the app's private storage and is deleted from the device when the user deletes that work or the app. Face data on our server for a shared sheet is kept and deleted together with the shared photos: when sharing ends, including when the user stops sharing, deletes the shared sheet or deletes their account. If a sheet was uploaded but the invitation could not be completed, it is deleted when the user deletes their account or asks us to delete it.</li>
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
                  <td class="py-2 pr-4">상품 ID, 구매 일시, 구매 토큰, 구독 상태와 만료일 등 구매 확인 정보</td>
                  <td class="py-2">구매·구독 상태 확인과 워터마크 해제 제공, 구매 복원 (기기에만 저장하며 계정과 연결하지 않음. Android는 구독 상태를 확인할 때 구매 토큰을 운영자의 서버로 보내 Google에 조회하며, 서버에는 저장하지 않음)</td>
                </tr>
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4 whitespace-nowrap">문의</td>
                  <td class="py-2 pr-4">문의 유형·제목·내용, 이용자가 직접 첨부한 사진·동영상, 계정 식별자, 앱 버전·기기 정보</td>
                  <td class="py-2">문의 확인 및 답변</td>
                </tr>
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4 whitespace-nowrap">스티커 시트 공유 (선택)</td>
                  <td class="py-2 pr-4">보낸 사람의 계정 식별자·이름·이메일 주소, 받는 사람의 이메일 주소, 수락한 사람의 계정 식별자, 시트 이름, 공유·수락 시각, 공유한 시트와 거기에 쓴 사진·편집 내용·얼굴 위치</td>
                  <td class="py-2">초대장 발송, 시트 전달과 변경 내용 반영, 공유 관리</td>
                </tr>
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4 whitespace-nowrap">실물 스티커 주문<br>(선택, 판매자가 수집)</td>
                  <td class="py-2 pr-4">계정 식별자, 받는 분의 이름·휴대폰 번호·주소·배송 메모, 인쇄할 시트의 그림, 시트에 쓴 원본 사진, 주문 상품·수량·금액, 쿠폰, 결제 결과(수단 이름·승인 시각·거래 번호), 송장 번호, 취소 사유, 주문 처리 기록, 동의 시각</td>
                  <td class="py-2">주문 접수와 결제 확인, 제작, 배송, 취소·환불</td>
                </tr>
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4 whitespace-nowrap">홍보 사용<br>(별도 선택 동의)</td>
                  <td class="py-2 pr-4">주문한 스티커 시트, 시트에 쓴 사진, 시트에 적은 이름</td>
                  <td class="py-2">판매자와 운영자의 스토어·SNS·앱 소개 등 홍보물 제작과 게시</td>
                </tr>
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4 whitespace-nowrap">주문 문제 신고<br>(선택, 판매자가 수집)</td>
                  <td class="py-2 pr-4">신고 유형·내용, 첨부한 사진, 처리 결과</td>
                  <td class="py-2">재제작·환불 등 불만 처리</td>
                </tr>
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4 whitespace-nowrap">광고</td>
                  <td class="py-2 pr-4">광고 식별자(Android 광고 ID / iOS IDFA, 허용한 경우), 기기·앱 정보, IP 주소</td>
                  <td class="py-2">보상형 광고 제공(광고 시청 시 스티커 시트 워터마크 1회 해제), 광고 성과 측정, 부정 사용 방지</td>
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
          <p class="mt-3">유료 상품(앱 안의 디지털 상품) 결제는 Google Play 또는 Apple App Store가, 실물 스티커 결제는 나이스정보통신㈜(나이스페이)가 처리하며, 운영자와 판매자는 카드 번호 등 결제 수단 정보를 받지 않습니다.</p>
          <p class="mt-3">시트를 받는 사람의 이메일 주소는 보낸 사람이 입력한 것입니다. 초대장을 받은 분은 앱을 쓰지 않더라도 아래 연락처로 자신의 이메일 주소 삭제를 요청할 수 있습니다.</p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">2. 보유 및 이용 기간</h2>
          <ul class="list-disc pl-5 space-y-1">
            <li>로그인 계정(이메일, 이름): 계정 삭제 시 즉시 삭제합니다.</li>
            <li>회원 기록(계정 식별자, 로그인 방식, 기기 종류, 가입·최근 로그인·삭제 일시): 계정 삭제 후 다른 정보와 분리해 1년간 보관한 뒤 파기합니다. 탈퇴 전 이용 내역과 문의에 관한 분쟁에 대응하기 위해서입니다.</li>
            <li>문의 내용과 첨부 파일: 문의 처리 후 3년 (「전자상거래 등에서의 소비자보호에 관한 법률」에 따른 소비자 불만·분쟁 처리 기록)</li>
            <li>유료 상품(앱 안의 디지털 상품) 구매 기록: Google Play·App Store가 각 사의 정책에 따라 보관합니다. 운영자는 구매 기록을 따로 보관하지 않으며, 구매·구독 상태와 Android 구매 토큰은 이용자의 기기에만 저장됩니다. 구독 상태를 확인하려고 서버로 보낸 구매 토큰은 조회에만 쓰고 저장하지 않습니다.</li>
            <li>공유한 시트와 사진, 공유 기록(보낸 사람·받는 사람의 이메일 주소 포함): 공유가 끝날 때까지. 끝나면 지체 없이 삭제합니다.</li>
            <li>초대장 메일 발송 기록: 발송 업체(Resend)의 기준에 따라 30일</li>
            <li>결제하지 않은 실물 주문의 시트 그림(주문 내역용 작은 그림과 원본 사진 포함, 아래도 같음): 주문한 지 24시간이 지나면 삭제합니다.</li>
            <li>제작 전에 취소한 실물 주문의 시트 그림: 취소하면 지체 없이 삭제합니다.</li>
            <li>인쇄할 시트의 그림, 원본 사진, 문제 신고 사진: 배송 완료 또는 환불 후 30일. 처리 중인 신고가 있으면 끝날 때까지 보관합니다. (발송 후 7일이 지나면 배송 완료로 봅니다.)</li>
            <li>홍보 사용에 동의한 스티커 시트와 사진: 동의를 철회할 때까지. 철회하면 지체 없이 게시물을 내리고 삭제합니다.</li>
            <li>실물 주문의 계약·청약 철회, 대금 결제와 상품 공급에 관한 기록(받는 분 정보 포함): 5년 (「전자상거래 등에서의 소비자보호에 관한 법률」)</li>
            <li>실물 주문 관련 소비자 불만·분쟁 처리 기록: 3년 (같은 법)</li>
            <li>이용 통계: 수집일로부터 최대 14개월</li>
            <li>비정상 종료 로그: 수집일로부터 90일</li>
          </ul>
          <p class="mt-3">계정을 삭제해도 위 법정 보관 기간에는 실물 주문 기록을 보관하며, 법에서 정한 목적 외에는 쓰지 않습니다.</p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">3. 개인정보의 제3자 제공</h2>
          <p>운영자는 이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만 이용자가 직접 스티커 시트를 공유하면 초대를 수락한 사람에게 위 '스티커 시트 공유'의 내용이 전달됩니다. 법령에 근거가 있거나 수사기관이 법령에 정한 절차에 따라 요청하는 경우도 예외로 합니다.</p>
          <p class="mt-3">실물 스티커 주문 정보는 판매자가 직접 수집하는 정보이며, 운영자는 판매자의 위탁을 받아 처리합니다.</p>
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
                  <td class="py-2 pr-4">Firebase 로그인·데이터 저장(시트 공유 기록과 실물 주문 기록 포함), Firebase Analytics 이용 통계, Firebase Crashlytics 비정상 종료 로그, AdMob 광고, Google Play 결제</td>
                  <td class="py-2">계정 정보, 문의 내용, 시트 공유 기록(보낸 사람·받는 사람 이메일 주소, 보낸 사람 이름, 시트 이름, 공유 시각), 1항 표의 실물 주문·문제 신고 항목(그림·사진 파일 제외), 구매 확인 정보, 이용 이벤트, 비정상 종료 로그, 광고 식별자, 기기 정보</td>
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
                  <td class="py-2 pr-4">문의 첨부 파일과 공유한 시트의 저장 및 전송, 실물 주문 접수 처리, 인쇄할 시트 그림·원본 사진·문제 신고 사진의 저장 및 전송, Android 구독 상태 조회</td>
                  <td class="py-2">문의 첨부 사진·동영상, 공유한 시트와 거기에 쓴 사진·편집 내용·얼굴 위치, 실물 주문 정보, 인쇄할 시트 그림, 원본 사진, 문제 신고 사진, Android 구매 토큰(저장하지 않음)</td>
                </tr>
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4">Plus Five Five, Inc. (Resend, 미국, privacy@resend.com)</td>
                  <td class="py-2 pr-4">시트 공유 초대장 메일 발송</td>
                  <td class="py-2">받는 사람 이메일 주소, 보낸 사람 이름, 시트 이름, 초대 링크</td>
                </tr>
                <tr>
                  <td class="py-2 pr-4">Discord Inc. (미국)</td>
                  <td class="py-2 pr-4">새 문의 접수 알림, 실물 주문·취소·문제 신고 알림 (담당자 확인용)</td>
                  <td class="py-2">문의 유형·제목·내용, 기기 정보, 첨부 링크와 첫 번째 사진 미리보기, 주문번호, 주문 상품·수량·금액, 결제 수단 이름, 쿠폰 코드, 목록에서 고른 취소 사유, 신고 유형과 사진 수 (받는 분 정보와 주문·신고 사진은 보내지 않음)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3 class="font-semibold text-gray-900 dark:text-white mt-6 mb-2">실물 스티커 주문의 처리 위탁 (판매자: 꼬순내스티커)</h3>
          <div class="overflow-x-auto">
            <table class="w-full text-sm border-collapse">
              <thead>
                <tr class="border-b border-gray-200 dark:border-gray-700 text-left">
                  <th class="py-2 pr-4 font-semibold">받는 자</th>
                  <th class="py-2 pr-4 font-semibold">맡기는 일</th>
                  <th class="py-2 font-semibold">항목</th>
                </tr>
              </thead>
              <tbody class="align-top">
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4">딸깍공방 (Cosunnae 운영자)</td>
                  <td class="py-2 pr-4">주문 접수·저장 시스템 운영 (위 표의 Google·Cloudflare·Discord 이용 포함)</td>
                  <td class="py-2">주문·문제 신고 정보 전체</td>
                </tr>
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4">나이스정보통신㈜ (나이스페이)</td>
                  <td class="py-2 pr-4">결제와 취소·환불</td>
                  <td class="py-2">받는 분의 이름·휴대폰 번호, 주문번호, 상품명, 금액, 이용자 구분값(계정 ID 등을 알아볼 수 없게 변환한 값)</td>
                </tr>
                <tr class="border-b border-gray-100 dark:border-gray-800">
                  <td class="py-2 pr-4">GS네트웍스 (GS Postbox), CJ대한통운㈜</td>
                  <td class="py-2 pr-4">택배 접수와 배송</td>
                  <td class="py-2">받는 분의 이름·휴대폰 번호·주소·배송 메모</td>
                </tr>
                <tr>
                  <td class="py-2 pr-4">㈜카카오 (카카오 우편번호 서비스)</td>
                  <td class="py-2 pr-4">주소·우편번호 찾기</td>
                  <td class="py-2">주소 검색어, 접속 정보(IP 주소 등)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="mt-3">인쇄와 재단은 판매자가 직접 하며 다른 업체에 맡기지 않습니다.</p>
          <p class="mt-3">국외 이전을 원하지 않으면 로그인·문의·시트 공유·실물 주문 기능을 쓰지 않거나 아래 연락처로 삭제를 요청할 수 있습니다. 다만 이 경우 문의를 남기거나 답변을 받을 수 없고, 시트를 공유하거나 공유받거나 실물 스티커를 주문할 수 없습니다. 구매와 구매 복원은 로그인 없이도 이용할 수 있습니다.</p>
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
          <p>이용자는 언제든지 자신의 개인정보 열람, 정정, 삭제, 처리 정지를 요청할 수 있습니다. 계정은 앱의 <strong>내 정보 → 계정 삭제</strong>에서 바로 삭제할 수 있으며, 앱을 쓸 수 없다면 <nuxt-link to="/cosunnae/delete-account" class="text-pink-700 dark:text-pink-300 hover:underline">계정 삭제 요청 페이지</nuxt-link>의 안내에 따라 이메일로 신청할 수 있습니다. 법령에 따라 보관해야 하는 정보는 해당 기간이 지난 뒤 파기합니다.</p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">7. 아동의 개인정보</h2>
          <p>서비스는 만 14세 미만 아동의 계정 생성을 목적으로 하지 않습니다. 만 14세 미만 아동의 개인정보가 법정대리인 동의 없이 수집된 사실을 알게 되면 즉시 삭제합니다. 이용자가 스티커로 만드는 아이 사진은 위에서 설명한 대로 기기 안에서 처리하며, 이용자가 그 사진을 쓴 시트를 공유하거나 실물로 주문하거나 문의·문제 신고에 첨부할 때만 서버로 전송됩니다.</p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">8. 개인정보의 파기</h2>
          <p>보유 기간이 끝나거나 처리 목적을 달성한 개인정보는 지체 없이 파기합니다. 전자 파일은 복구할 수 없는 방법으로 삭제합니다.</p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">9. 안전성 확보 조치</h2>
          <p>전송 구간 암호화(HTTPS), 접근 권한 최소화, 문의는 작성한 본인만, 공유한 시트는 보낸 사람과 초대를 수락한 사람만 이용할 수 있도록 하는 접근 통제를 적용하고 있습니다. 실물 주문 정보는 주문한 본인과 주문을 처리하는 담당자만 볼 수 있으며, 인쇄할 시트 그림, 원본 사진, 문제 신고 사진은 공개되지 않는 저장소에 둡니다.</p>
        </section>

        <section>
          <h2 class="text-xl font-semibold text-gray-900 dark:text-white mb-3">10. 개인정보 보호책임자</h2>
          <ul class="list-none space-y-1">
            <li>운영자: 딸깍공방</li>
            <li>이메일: <a href="mailto:justinit.service@gmail.com" class="text-pink-700 dark:text-pink-300 hover:underline">justinit.service@gmail.com</a></li>
          </ul>
          <p class="mt-4 font-semibold text-gray-900 dark:text-white">실물 스티커 주문의 개인정보 문의</p>
          <ul class="list-none mt-1 space-y-1">
            <li>판매자: 꼬순내스티커 (개인정보 보호책임자)</li>
            <li>전화: 010-6822-9802</li>
            <li>이메일: <a href="mailto:cosunnae.studio@gmail.com" class="text-pink-700 dark:text-pink-300 hover:underline">cosunnae.studio@gmail.com</a></li>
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
  name: 'CosunnaePrivacy',
  head() {
    return { title: '개인정보처리방침 - Cosunnae' }
  },
}
</script>
