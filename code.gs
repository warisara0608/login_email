<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <title>เข้าสู่ระบบ / สมัครสมาชิก</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
  <style>
    body { font-family: 'Inter', sans-serif; }
    .glass-card {
      background: rgba(255, 255, 255, 0.85);
      backdrop-filter: blur(10px);
    }
    .loader {
      border-top-color: #6366f1;
      animation: spinner 1.5s linear infinite;
    }
    @keyframes spinner { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
  </style>
</head>
<body class="bg-gradient-to-tr from-indigo-50 via-purple-50 to-pink-50 min-h-screen flex items-center justify-center p-4">

  <div class="glass-card w-full max-w-md p-8 rounded-3xl shadow-2xl border border-white/50 relative overflow-hidden">
    
    <div id="loadingOverlay" class="hidden absolute inset-0 bg-white/70 z-50 flex flex-col items-center justify-center backdrop-blur-sm">
      <div class="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-12 w-12 mb-4"></div>
      <p class="text-indigo-600 font-medium text-sm">กำลังประมวลผลระบบ...</p>
    </div>

    <div id="loginFormSection">
      <div class="text-center mb-8">
        <h2 class="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">ยินดีต้อนรับกลับมา</h2>
        <p class="text-gray-400 text-sm mt-2">กรุณากรอกข้อมูลเพื่อเข้าสู่ระบบ</p>
      </div>
      
      <form id="loginForm" onsubmit="handleLogin(event)">
        <div class="mb-4">
          <label class="block text-gray-600 text-xs font-semibold uppercase tracking-wider mb-2">อีเมล</label>
          <input type="email" id="loginEmail" required class="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition text-gray-700 text-sm">
        </div>
        <div class="mb-6">
          <label class="block text-gray-600 text-xs font-semibold uppercase tracking-wider mb-2">รหัสผ่าน</label>
          <input type="password" id="loginPassword" required class="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition text-gray-700 text-sm">
        </div>
        <button type="submit" class="w-full py-3.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-200 hover:shadow-xl hover:opacity-95 transition-all duration-300 transform active:scale-95 text-sm">
          เข้าสู่ระบบ
        </button>
      </form>
      
      <div class="text-center mt-6">
        <p class="text-sm text-gray-500">ยังไม่มีบัญชีใช่ไหม? <a href="#" onclick="toggleForm(false)" class="text-indigo-500 font-semibold hover:underline">สมัครสมาชิก</a></p>
      </div>
    </div>

    <div id="registerFormSection" class="hidden">
      <div class="text-center mb-8">
        <h2 class="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">สร้างบัญชีใหม่</h2>
        <p class="text-gray-400 text-sm mt-2">เข้าร่วมระบบมินิมอลกับเราวันนี้</p>
      </div>
      
      <form id="registerForm" onsubmit="handleRegister(event)">
        <div class="mb-4">
          <label class="block text-gray-600 text-xs font-semibold uppercase tracking-wider mb-2">ชื่อผู้ใช้</label>
          <input type="text" id="regUsername" required class="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 transition text-gray-700 text-sm">
        </div>
        <div class="mb-4">
          <label class="block text-gray-600 text-xs font-semibold uppercase tracking-wider mb-2">อีเมล</label>
          <input type="email" id="regEmail" required class="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 transition text-gray-700 text-sm">
        </div>
        <div class="mb-6">
          <label class="block text-gray-600 text-xs font-semibold uppercase tracking-wider mb-2">รหัสผ่าน</label>
          <input type="password" id="regPassword" required class="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 transition text-gray-700 text-sm">
        </div>
        <button type="submit" class="w-full py-3.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl shadow-lg shadow-purple-200 hover:shadow-xl hover:opacity-95 transition-all duration-300 transform active:scale-95 text-sm">
          ลงทะเบียนสมาชิก
        </button>
      </form>
      
      <div class="text-center mt-6">
        <p class="text-sm text-gray-500">มีบัญชีอยู่แล้ว? <a href="#" onclick="toggleForm(true)" class="text-purple-500 font-semibold hover:underline">เข้าสู่ระบบที่นี่</a></p>
      </div>
    </div>

  </div>

  <script>
    const loader = document.getElementById('loadingOverlay');

    function toggleForm(showLogin) {
      if (showLogin) {
        document.getElementById('loginFormSection').classList.remove('hidden');
        document.getElementById('registerFormSection').classList.add('hidden');
      } else {
        document.getElementById('loginFormSection').classList.add('hidden');
        document.getElementById('registerFormSection').classList.remove('hidden');
      }
    }

    // ฟังก์ชันจัดการตอน Login
    function handleLogin(e) {
      e.preventDefault();
      loader.classList.remove('hidden');
      
      const email = document.getElementById('loginEmail').value;
      const pass = document.getElementById('loginPassword').value;

      google.script.run
        .withSuccessHandler(function(res) {
          loader.classList.add('hidden');
          if (res.success) {
            Swal.fire({
              icon: 'success',
              title: 'เข้าสู่ระบบสำเร็จ!',
              text: 'กำลังนำทางคุณไปยังหน้าถัดไป...',
              timer: 2000,
              showConfirmButton: false
            }).then(() => {
              // ทะลุ iframe ของ Google Web App ออกไปยังลิ้งก์ที่กำหนด
              window.top.location.href = res.redirectUrl;
            });
          } else {
            Swal.fire({ icon: 'error', title: 'ล้มเหลว', text: res.message, confirmButtonColor: '#6366f1' });
          }
        })
        .withFailureHandler(function(err) {
          loader.classList.add('hidden');
          Swal.fire({ icon: 'error', title: 'เกิดข้อผิดพลาด', text: err.message });
        })
        .loginUser(email, pass);
    }

    // ฟังก์ชันจัดการตอนสมัครสมาชิก
    function handleRegister(e) {
      e.preventDefault();
      loader.classList.remove('hidden');

      const user = document.getElementById('regUsername').value;
      const email = document.getElementById('regEmail').value;
      const pass = document.getElementById('regPassword').value;

      google.script.run
        .withSuccessHandler(function(res) {
          loader.classList.add('hidden');
          if (res.success) {
            Swal.fire({
              icon: 'success',
              title: 'ลงทะเบียนสำเร็จ ✨',
              text: res.message,
              confirmButtonColor: '#a855f7'
            }).then(() => {
              document.getElementById('registerForm').reset();
              toggleForm(true); // กลับไปหน้าล็อกอินอัตโนมัติ
            });
          } else {
            Swal.fire({ icon: 'warning', title: 'ตรวจสอบข้อมูล', text: res.message, confirmButtonColor: '#a855f7' });
          }
        })
        .withFailureHandler(function(err) {
          loader.classList.add('hidden');
          Swal.fire({ icon: 'error', title: 'เกิดข้อผิดพลาด', text: err.message });
        })
        .registerUser(user, email, pass);
    }
  </script>
</body>
</html>