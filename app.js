const screens = [...document.querySelectorAll('.screen')];
const navButtons = [...document.querySelectorAll('[data-go]')];
const tabButtons = [...document.querySelectorAll('.tabbar [data-go]')];
const toast = document.querySelector('#toast');
const tripSummary = document.querySelector('#tripSummary');
const tripForm = document.querySelector('#tripForm');
const topAlert = document.querySelector('#topAlert');
const mapLayer = document.querySelector('#mapLayer');
const mapReset = document.querySelector('#mapReset');
const missionList = document.querySelector('#missionList');
const missionSelected = document.querySelector('#missionSelected');
const missionFilterButtons = [...document.querySelectorAll('[data-mission-filter]')];
const smartAlertSummary = document.querySelector('#smartAlertSummary');
const assistantAnswer = document.querySelector('#assistantAnswer');

const typeLabel = {
  embassy: 'سفارة',
  consulate: 'قنصلية',
  permanent: 'بعثة دائمة'
};

const missions = [
  ['riyadh', 'embassy', '🇸🇦', 'السعودية - الرياض', 'الرياض', 'المملكة العربية السعودية', 579.3, 166.8],
  ['kuwait', 'embassy', '🇰🇼', 'الكويت - مدينة الكويت', 'مدينة الكويت', 'الكويت', 582.6, 154.9],
  ['abudhabi', 'embassy', '🇦🇪', 'الإمارات - أبوظبي', 'أبوظبي', 'الإمارات العربية المتحدة', 599.0, 167.5],
  ['muscat', 'embassy', '🇴🇲', 'عمان - مسقط', 'مسقط', 'سلطنة عمان', 609.2, 169.7],
  ['doha', 'embassy', '🇶🇦', 'قطر - الدوحة', 'الدوحة', 'قطر', 591.7, 165.4],
  ['baghdad', 'embassy', '🇮🇶', 'العراق - بغداد', 'بغداد', 'العراق', 573.4, 144.9],
  ['amman', 'embassy', '🇯🇴', 'الأردن - عمّان', 'عمّان', 'الأردن', 551.8, 148.3],
  ['damascus', 'embassy', '🇸🇾', 'سوريا - دمشق', 'دمشق', 'سوريا', 552.7, 144.4],
  ['ankara', 'embassy', '🇹🇷', 'تركيا - أنقرة', 'أنقرة', 'تركيا', 544.0, 127.9],
  ['cairo', 'embassy', '🇪🇬', 'مصر - القاهرة', 'القاهرة', 'مصر', 539.8, 153.2],
  ['khartoum', 'embassy', '🇸🇩', 'السودان - الخرطوم', 'الخرطوم', 'السودان', 543.2, 190.4],
  ['islamabad', 'embassy', '🇵🇰', 'باكستان - إسلام آباد', 'إسلام آباد', 'باكستان', 646.7, 143.9],
  ['newdelhi', 'embassy', '🇮🇳', 'الهند - نيودلهي', 'نيودلهي', 'الهند', 657.3, 156.9],
  ['kuala', 'embassy', '🇲🇾', 'ماليزيا - كوالالمبور', 'كوالالمبور', 'ماليزيا', 719.9, 222.0],
  ['jakarta', 'embassy', '🇮🇩', 'إندونيسيا - جاكرتا', 'جاكرتا', 'إندونيسيا', 733.0, 245.9],
  ['bangkok', 'embassy', '🇹🇭', 'تايلند - بانكوك', 'بانكوك', 'تايلند', 716.8, 194.8],
  ['beijing', 'embassy', '🇨🇳', 'الصين - بكين', 'بكين', 'الصين', 757.5, 128.0],
  ['seoul', 'embassy', '🇰🇷', 'كوريا الجنوبية - سيول', 'سيول', 'كوريا الجنوبية', 784.5, 134.0],
  ['tokyo', 'embassy', '🇯🇵', 'اليابان - طوكيو', 'طوكيو', 'اليابان', 816.9, 138.8],
  ['rome', 'embassy', '🇮🇹', 'إيطاليا - روما', 'روما', 'إيطاليا', 491.9, 122.9],
  ['berlin', 'embassy', '🇩🇪', 'ألمانيا - برلين', 'برلين', 'ألمانيا', 494.3, 95.8],
  ['moscow', 'embassy', '🇷🇺', 'روسيا - موسكو', 'موسكو', 'روسيا', 556.1, 87.5],
  ['tunis', 'embassy', '🇹🇳', 'تونس - تونس', 'تونس', 'تونس', 486.0, 135.9],
  ['algiers', 'embassy', '🇩🇿', 'الجزائر - الجزائر', 'الجزائر', 'الجزائر', 467.8, 136.1],
  ['rabat', 'embassy', '🇲🇦', 'المغرب - الرباط', 'الرباط', 'المغرب', 442.5, 143.1],
  ['washington', 'embassy', '🇺🇸', 'الولايات المتحدة - واشنطن', 'واشنطن', 'الولايات المتحدة', 263.1, 130.6],
  ['brasilia', 'embassy', '🇧🇷', 'البرازيل - برازيليا', 'برازيليا', 'البرازيل', 337.6, 270.4],
  ['jeddah', 'consulate', '🇸🇦', 'السعودية - جدة', 'جدة', 'المملكة العربية السعودية', 560.2, 175.1],
  ['najaf', 'consulate', '🇮🇶', 'العراق - النجف', 'النجف', 'العراق', 573.2, 148.2],
  ['dubai', 'consulate', '🇦🇪', 'الإمارات - دبي', 'دبي', 'الإمارات العربية المتحدة', 601.2, 165.6],
  ['karachi', 'consulate', '🇵🇰', 'باكستان - كراتشي', 'كراتشي', 'باكستان', 631.2, 166.5],
  ['mumbai', 'consulate', '🇮🇳', 'الهند - مومباي', 'مومباي', 'الهند', 646.2, 181.3],
  ['laayoune', 'consulate', '🇲🇦', 'المغرب - العيون', 'العيون', 'المغرب', 426.4, 160.7],
  ['newyork', 'permanent', '🇺🇳', 'نيويورك - الأمم المتحدة', 'نيويورك', 'الولايات المتحدة', 270.9, 126.0],
  ['geneva', 'permanent', '🇺🇳', 'جنيف - الأمم المتحدة', 'جنيف', 'سويسرا', 475.7, 111.9],
  ['brussels', 'permanent', '🇪🇺', 'بروكسل - البعثة الدائمة', 'بروكسل', 'بلجيكا', 471.1, 100.0]
].map(([id, type, flag, title, city, country, x, y]) => ({
  id,
  type,
  flag,
  title,
  city,
  country,
  xPct: (x / 920) * 100,
  yPct: (y / 460) * 100
}));

let activeMissionFilter = 'all';
let selectedMissionId = '';
let toastTimer;

const showToast = (message) => {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
};

const goToScreen = (id) => {
  screens.forEach((screen) => screen.classList.toggle('is-active', screen.id === id));
  tabButtons.forEach((button) => button.classList.toggle('is-active', button.dataset.go === id));
  const active = document.querySelector(`#${id}`);
  if (active) active.scrollTop = 0;
};

navButtons.forEach((button) => {
  button.addEventListener('click', () => goToScreen(button.dataset.go));
});

document.querySelector('[data-dismiss-alert]')?.addEventListener('click', () => {
  topAlert.hidden = true;
});

document.querySelectorAll('.warning-card > button').forEach((button) => {
  button.addEventListener('click', () => button.closest('.warning-card').remove());
});

document.querySelectorAll('.service-grid button').forEach((button) => {
  button.addEventListener('click', () => showToast(`تم فتح إرشادات: ${button.textContent.trim()}`));
});

document.querySelector('#safeNow')?.addEventListener('click', () => {
  showToast('تم تسجيل حالتك: أنت بخير. تم إبلاغ جهة الاتصال وتحديث حالة الرحلة.');
  tripSummary?.classList.add('is-confirmed');
});

document.querySelector('#openChat')?.addEventListener('click', () => {
  showToast('تم فتح المحادثة الرقمية للحالات العاجلة.');
});

document.querySelector('#vaultUpload')?.addEventListener('click', () => {
  showToast('تمت إضافة الوثيقة إلى الخزنة الرقمية في هذا النموذج.');
});

document.querySelectorAll('[data-answer]').forEach((button) => {
  button.addEventListener('click', () => {
    if (assistantAnswer) assistantAnswer.textContent = button.dataset.answer;
  });
});

if (tripForm) {
  const today = new Date();
  const start = new Date(today);
  start.setDate(today.getDate() + 14);
  const end = new Date(today);
  end.setDate(today.getDate() + 21);
  tripForm.elements.start.valueAsDate = start;
  tripForm.elements.end.valueAsDate = end;

  tripForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(tripForm);
    const country = data.get('country');
    const city = data.get('city');
    const travelers = data.get('travelers');
    const alertLevel = data.get('alertLevel');
    tripSummary.innerHTML = `
      <div>
        <span>رحلتك الحالية</span>
        <strong>${country} - ${city}</strong>
        <small>${travelers} مسافر/مسافرين. ${alertLevel}. التنبيهات مفعلة حسب الوجهة.</small>
      </div>
      <button type="button" data-go="trip">تعديل</button>
    `;
    if (smartAlertSummary) {
      smartAlertSummary.innerHTML = `
        <div>
          <span>تنبيه ذكي مقترح</span>
          <strong>${city}، ${country}</strong>
          <small>${alertLevel}. سيتم تحديثك عند تغير مستوى التحذير أو ظهور تنبيه مرتبط بالمدينة.</small>
        </div>
      `;
    }
    tripSummary.querySelector('[data-go]')?.addEventListener('click', () => goToScreen('trip'));
    showToast('تم حفظ الرحلة وتفعيل تنبيهات السفر.');
    goToScreen('home');
  });
}

const getVisibleMissions = () => missions.filter((mission) => activeMissionFilter === 'all' || mission.type === activeMissionFilter);

const resetMapZoom = () => {
  selectedMissionId = '';
  if (mapLayer) {
    mapLayer.style.transform = 'scale(1)';
    mapLayer.style.transformOrigin = '50% 50%';
  }
  if (missionSelected) {
    missionSelected.innerHTML = '<span>اختر بعثة من الخريطة أو القائمة</span><strong>سيظهر اسم المدينة ونوع البعثة هنا.</strong>';
  }
};

const selectMission = (missionId) => {
  const mission = missions.find((item) => item.id === missionId);
  if (!mission) return;
  selectedMissionId = mission.id;
  if (mapLayer) {
    mapLayer.style.transformOrigin = `${mission.xPct}% ${mission.yPct}%`;
    mapLayer.style.transform = 'scale(1.9)';
  }
  if (missionSelected) {
    missionSelected.innerHTML = `
      <span>${mission.flag} ${typeLabel[mission.type]}</span>
      <strong>${mission.title}</strong>
      <span>المدينة: ${mission.city} | الدولة: ${mission.country}</span>
    `;
  }
  renderMissions();
};

function renderMissions() {
  if (!mapLayer || !missionList) return;
  const visibleMissions = getVisibleMissions();
  mapLayer.querySelectorAll('.map-pin').forEach((pin) => pin.remove());
  missionList.innerHTML = '';

  visibleMissions.forEach((mission) => {
    const pin = document.createElement('button');
    pin.type = 'button';
    pin.className = `map-pin ${mission.type}`;
    pin.classList.toggle('is-selected', mission.id === selectedMissionId);
    pin.style.left = `${mission.xPct}%`;
    pin.style.top = `${mission.yPct}%`;
    pin.setAttribute('aria-label', `${typeLabel[mission.type]} ${mission.title}`);
    pin.addEventListener('click', () => selectMission(mission.id));
    mapLayer.appendChild(pin);

    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'mission-item';
    item.classList.toggle('is-selected', mission.id === selectedMissionId);
    item.innerHTML = `<strong>${mission.flag} ${mission.title}</strong><span>${typeLabel[mission.type]}</span>`;
    item.addEventListener('click', () => selectMission(mission.id));
    missionList.appendChild(item);
  });
}

missionFilterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeMissionFilter = button.dataset.missionFilter;
    missionFilterButtons.forEach((item) => item.classList.toggle('is-active', item.dataset.missionFilter === activeMissionFilter));
    resetMapZoom();
    renderMissions();
  });
});

mapReset?.addEventListener('click', () => {
  activeMissionFilter = 'all';
  missionFilterButtons.forEach((item) => item.classList.toggle('is-active', item.dataset.missionFilter === 'all'));
  resetMapZoom();
  renderMissions();
});

renderMissions();
