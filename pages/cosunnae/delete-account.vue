<template>
  <div class="min-h-screen bg-white dark:bg-gray-900">
    <div class="max-w-3xl mx-auto px-6 py-16">
      <nuxt-link to="/cosunnae" class="text-pink-700 dark:text-pink-300 text-sm hover:underline mb-8 block">← Cosunnae</nuxt-link>
      <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">계정 및 데이터 삭제 요청</h1>
      <p class="text-gray-500 dark:text-gray-400 text-sm mb-10">시행일: 2027년 1월 1일</p>

      <div class="text-gray-700 dark:text-gray-300 leading-relaxed space-y-6">
        <p>Cosunnae(이전 이름 누끼콕) 계정은 앱에서 바로 삭제할 수 있어요. 앱을 쓸 수 없다면 이메일로 요청해 주세요.</p>

        <div class="bg-pink-50 dark:bg-gray-800 rounded-2xl p-6 border border-pink-200 dark:border-gray-700">
          <p class="font-semibold text-gray-900 dark:text-white mb-1">앱에서 삭제하기</p>
          <p class="text-sm">Cosunnae 앱 → <strong>내 정보</strong> → <strong>계정 삭제</strong></p>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-2">로그인한 지 오래됐다면 본인 확인을 위해 한 번 더 로그인해야 할 수 있어요.</p>
        </div>

        <div class="rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
          <p class="font-semibold text-gray-900 dark:text-white mb-1">이메일로 요청하기</p>
          <a href="mailto:justinit.service@gmail.com?subject=[Cosunnae] 계정 삭제 요청"
             class="text-pink-700 dark:text-pink-300 hover:underline">
            justinit.service@gmail.com
          </a>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-2">제목: [Cosunnae] 계정 삭제 요청</p>
          <p class="text-sm text-gray-500 dark:text-gray-400">본문: 로그인 방식(Google, Apple 또는 카카오)과 계정 이메일</p>
        </div>

        <div>
          <p class="font-semibold text-gray-900 dark:text-white mb-2">바로 삭제되는 데이터</p>
          <ul class="list-disc pl-5 space-y-1 text-sm">
            <li>로그인 계정 (이메일, 이름·닉네임)</li>
            <li>내가 공유한 스티커 시트와 사진, 공유 기록. 받는 사람도 더 이상 새로 받을 수 없어요. 받는 사람이 미리 복제하거나 내보낸 파일은 지울 수 없어요.</li>
            <li>카카오로 로그인했다면 카카오 계정과 Cosunnae의 연결도 끊어요.</li>
          </ul>
        </div>

        <div>
          <p class="font-semibold text-gray-900 dark:text-white mb-2">삭제 후 일정 기간 보관하는 데이터</p>
          <p class="text-sm mb-2">아래 정보는 다른 정보와 분리해 정해진 기간 동안 보관한 뒤 파기합니다. 이 기간에는 아래 적은 목적 외에는 쓰지 않습니다.</p>
          <ul class="list-disc pl-5 space-y-1 text-sm">
            <li>회원 기록 (계정 식별자, 로그인 방식, 기기 종류, 가입·최근 로그인·삭제 일시): 1년, 탈퇴 전 이용 내역과 문의에 관한 분쟁 대응</li>
            <li>문의 내용과 첨부 사진·동영상: 3년, 「전자상거래 등에서의 소비자보호에 관한 법률」에 따른 소비자 불만·분쟁 처리 기록</li>
            <li>실물 스티커 주문·결제 기록(받는 분 정보 포함): 5년, 주문 관련 불만·분쟁 처리 기록: 3년, 같은 법에 따른 보관</li>
          </ul>
        </div>

        <div>
          <p class="font-semibold text-gray-900 dark:text-white mb-2">처리 기간</p>
          <p class="text-sm">앱에서 삭제하면 바로 처리돼요. 이메일 요청은 접수 후 영업일 기준 7일 이내에 처리하고, 결과를 이메일로 알려드립니다.</p>
        </div>

        <div>
          <p class="font-semibold text-gray-900 dark:text-white mb-2">유의사항</p>
          <ul class="list-disc pl-5 space-y-1 text-sm">
            <li>삭제한 데이터는 복구할 수 없습니다.</li>
            <li>구매 상태는 계정이 아니라 기기와 스토어 구매 기록에 남기 때문에, 계정을 삭제해도 월간 구독과 워터마크 평생 해제는 그대로 쓸 수 있습니다.</li>
            <li><strong>월간 구독은 계정을 삭제하거나 앱을 지워도 자동으로 해지되지 않습니다.</strong> 더 결제되지 않게 하려면 Google Play 또는 App Store의 구독 설정에서 해지해 주세요.</li>
            <li>월간 구독과 워터마크 평생 해제는 Google Play 또는 App Store 구매 기록에 남아 있어, 같은 스토어 계정으로 다시 복원할 수 있습니다.</li>
            <li>스토어 결제 내역은 Google·Apple이 따로 관리하며, 운영자가 지울 수 없습니다.</li>
            <li>진행 중인 실물 스티커 주문이 있으면 배송이 끝난 뒤 계정을 삭제해 주세요. 계정을 삭제하면 앱에서 주문 내역을 볼 수 없습니다.</li>
            <li>공유·주문하거나 문의에 첨부하지 않은 사진과 작업 중인 내용은 기기 안에만 저장됩니다. 앱을 삭제하면 함께 지워지며, 앨범에 저장한 스티커는 사진 앱에서 직접 지워 주세요.</li>
          </ul>
        </div>

        <div>
          <p class="font-semibold text-gray-900 dark:text-white mb-2">계정 없이 쓰셨다면</p>
          <p class="text-sm">로그인하지 않았다면 운영자가 보관하는 계정 정보가 없습니다. 앱을 삭제하면 기기에 남은 데이터가 모두 지워집니다. 광고 식별자와 이용 통계는 기기 설정에서 광고 ID를 재설정하거나 삭제해 관리할 수 있습니다.</p>
        </div>

        <p class="text-sm text-gray-500 dark:text-gray-400">자세한 내용은 <nuxt-link to="/cosunnae/privacy" class="text-pink-700 dark:text-pink-300 hover:underline">개인정보처리방침</nuxt-link>을 참고해 주세요.</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CosunnaeDeleteAccount',
  head() {
    return { title: '계정 삭제 요청 - Cosunnae' }
  },
}
</script>
