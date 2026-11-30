/* =========================================================
   시공 경험(프로젝트) 데이터
   - 실제 시공 사진만 사용하세요. 사진이 없으면 '사진 준비중'으로 표시됩니다.
   - 사진 넣는 방법:
     1) assets/images/projects/project-1/ 폴더에 사진 파일 복사 (예: 01.jpg)
     2) 아래 photos 배열에 { src: 'assets/images/projects/project-1/01.jpg', caption: '설명' } 추가
     3) 시공 전후 사진이 있으면 beforeAfter 의 before / after 에 경로 입력
   - 권장: 가로 1600px, JPG 또는 WebP, 한 장당 300KB 내외 (README 참고)
   - 고객사명·로고·계약금액은 공개 승인을 받은 경우에만 입력하세요.
   ========================================================= */
window.SA_PROJECTS = [
  {
    id: 'project-1',
    category: 'PEARL ABYSS HEADQUARTERS — ELEVATOR SURFACE PROTECTION',
    title: '펄어비스 본사 사옥 승강기',
    summary: '최초 1대 샘플 시공 후 품질 만족으로 10대 추가 시공',
    highlight: '한 대의 시공 품질이, 열 대의 추가 시공으로 이어졌습니다.',
    material: '스테인리스 승강기 내부 마감재',
    siteType: '경기도 과천시 펄어비스 본사 사옥',
    scale: '승강기 11개 호기 (초도 1개 호기 · 추가 10개 호기)',
    challenge: '이용과 이동이 잦은 사옥 승강기의 스테인리스 내부 마감재를 보호하면서, 여러 대에 걸쳐 균일한 시공 품질을 확보하는 것이 중요했습니다.',
    solution: '최초 1대에 보호필름을 샘플 시공해 품질을 확인받은 뒤, 공용 승강기 2대와 직원용 승강기 8대에 추가 시공했습니다.',
    process: [
      '승강기 1대에 보호필름 샘플 시공',
      '샘플 시공 품질 확인 후 추가 시공 범위 확정',
      '공용 승강기 2대와 직원용 승강기 8대 추가 시공',
      '패널 모서리와 조작부 주변 정밀 마감 및 최종 확인'
    ],
    result: '최초 샘플 승강기 1대를 포함해 총 11대의 스테인리스 내부 마감재 표면보호 시공을 완료했습니다.',
    client: '',          // 공개 승인된 경우에만 입력
    photos: [
      { src: 'assets/images/projects/project-1/11-completed-elevator-interior.jpg', caption: '완성된 승강기 내부' }
    ],
    story: [
      {
        title: '프로젝트 소개',
        description: '경기도 과천시 펄어비스 본사 사옥의 스테인리스 승강기 내부 마감재에 표면보호필름을 시공했습니다. 초도 시공으로 확인한 품질을 바탕으로 추가 10개 호기까지 총 11개 호기를 마무리했습니다.',
        photos: [
          { src: 'assets/images/projects/project-1/01-overview-elevator-bank.jpg', caption: '펄어비스 본사 사옥 승강기 공용부 전경' },
          { src: 'assets/images/projects/project-1/02-overview-elevator-corridor.jpg', caption: '승강기 주변 내부 전경' }
        ]
      },
      {
        title: '최초 샘플 시공',
        description: '먼저 승강기 1대에 필름을 적용해 표면 상태와 마감 품질을 확인했습니다.',
        photos: [
          { src: 'assets/images/projects/project-1/03-sample-film-application.jpg', caption: '샘플 승강기 패널 필름 시공' },
          { src: 'assets/images/projects/project-1/04-sample-panel-application.jpg', caption: '패널 면에 필름을 정밀 부착' }
        ]
      },
      {
        title: '추가 10대 시공',
        description: '샘플 시공 품질에 대한 만족을 바탕으로 공용 승강기 2대와 직원용 승강기 8대에 추가 시공을 진행했습니다.',
        photos: [
          { src: 'assets/images/projects/project-1/05-additional-work-panel.jpg', caption: '추가 호기 패널 시공' },
          { src: 'assets/images/projects/project-1/06-additional-work-elevator.jpg', caption: '승강기 내부 필름 부착 작업' }
        ]
      },
      {
        title: '정밀 마감 작업',
        description: '조작부와 패널 가장자리 등 세밀한 부분까지 표면을 정리하고 마감 상태를 점검했습니다.',
        photos: [
          { src: 'assets/images/projects/project-1/07-edge-surface-preparation.jpg', caption: '패널 모서리와 표면 정리' },
          { src: 'assets/images/projects/project-1/08-precision-control-panel.jpg', caption: '조작부 주변 정밀 작업' },
          { src: 'assets/images/projects/project-1/09-precision-panel-finish.jpg', caption: '패널 하단 마감 확인' }
        ]
      },
      {
        title: '최종 완성 결과',
        description: '샘플 1대와 추가 10대, 총 11대의 승강기 내부 표면보호 시공을 마무리했습니다.',
        photos: [
          { src: 'assets/images/projects/project-1/10-completed-elevator-bank.jpg', caption: '시공 완료된 승강기 공용부' },
          { src: 'assets/images/projects/project-1/11-completed-elevator-interior.jpg', caption: '시공 완료된 승강기 내부' }
        ]
      }
    ],
    beforeAfter: { before: '', after: '' }
  },
  {
    id: 'project-2',
    category: 'HYUNDAI DEPARTMENT STORE GROUP HEADQUARTERS — ELEVATOR SURFACE PROTECTION',
    title: '현대백화점그룹 본사 사옥 승강기',
    summary: '최초 1대 시공 후 품질을 인정받아 총 4대로 확대 시공한 기업 사옥 프로젝트',
    highlight: '한 대의 시공으로 인정받은 품질, 네 대의 완성으로 증명한 기술력',
    material: '승강기 내부 스테인리스 마감재',
    siteType: '서울특별시 현대백화점그룹 본사 사옥',
    scale: '승강기 4개 호기 (초도 1개 호기 · 추가 3개 호기)',
    challenge: '승강기 내부 스테인리스 표면과 각 마감 구조에 맞춰 보호필름을 시공하고, 조작 버튼과 복잡한 부위를 세밀하게 마감해야 했습니다.',
    solution: '현대엘리베이터와 협업해 공용 승강기 1개 호기를 먼저 시공한 후, 품질 확인을 거쳐 직원용 승강기 3개 호기를 추가 시공했습니다.',
    process: [
      '주차장에서 로비로 연결되는 공용 승강기 1대 시공',
      '스테인리스 표면과 구조에 맞춰 보호필름 부착',
      '조작 버튼과 복잡한 부위 정밀 핸드커팅',
      '직원용 승강기 3대 추가 시공 및 마감 확인'
    ],
    result: '현대엘리베이터와 협업해 총 4개 호기의 승강기 표면보호 시공을 완료했습니다. 정밀한 수작업과 세심한 마감으로 현장 요구에 맞는 결과물을 완성했습니다.',
    client: '',
    naturalImages: true,
    photos: [
      { src: 'assets/images/projects/project-2/hdept-case02-15-completed-elevator-interior.jpg', caption: '시공 완료된 승강기 내부' }
    ],
    story: [
      {
        title: '프로젝트 소개',
        description: '서울특별시 현대백화점그룹 본사 사옥의 승강기 표면보호 프로젝트입니다. 현대엘리베이터와 협업해 공용 승강기 1개 호기를 먼저 시공한 뒤 품질 확인을 거쳐 직원용 승강기 3개 호기를 추가해 총 4개 호기를 완성했습니다. 소재의 특성과 현장 구조를 고려한 정밀 시공과 세심한 마감에 집중했습니다.',
        photos: [
          { src: 'assets/images/projects/project-2/hdept-case02-02-elevator-lobby.jpg', caption: '현장 승강기 로비' }
        ]
      },
      {
        title: '최초 공용 승강기 시공',
        description: '주차장에서 로비로 연결되는 공용 승강기 1대를 첫 시공 대상으로 삼아 내부 상태와 작업 범위를 확인했습니다.',
        photos: [
          { src: 'assets/images/projects/project-2/hdept-case02-03-initial-elevator-view.jpg', caption: '최초 시공 승강기 내부 모습' }
        ]
      },
      {
        title: '스테인리스 보호필름 부착',
        description: '승강기 내부 스테인리스 마감재의 형태에 맞춰 보호필름을 부착하고 밀착 작업을 진행했습니다.',
        photos: [
          { src: 'assets/images/projects/project-2/hdept-case02-04-film-application-wide.jpg', caption: '승강기 내부 필름 부착 작업' },
          { src: 'assets/images/projects/project-2/hdept-case02-05-film-application-panel.jpg', caption: '스테인리스 패널에 필름을 부착' },
          { src: 'assets/images/projects/project-2/hdept-case02-06-film-squeegee-detail.jpg', caption: '필름 밀착 작업' }
        ]
      },
      {
        title: '버튼 주변 정밀 핸드커팅',
        description: '승강기 조작 버튼 하나하나의 형태에 맞춰 손으로 필름을 정밀하게 재단했습니다. 버튼과 복잡한 부위의 마감에 집중한 작업입니다.',
        photos: [
          { src: 'assets/images/projects/project-2/hdept-case02-07-hand-cut-button-detail.jpg', caption: '버튼 주변 정밀 핸드커팅' },
          { src: 'assets/images/projects/project-2/hdept-case02-08-hand-cut-button-trim.jpg', caption: '버튼 형상에 맞춘 필름 정리' },
          { src: 'assets/images/projects/project-2/hdept-case02-09-precision-film-peel.jpg', caption: '조작부 가장자리 필름 정밀 재단' }
        ]
      },
      {
        title: '세부 마감 및 품질 확인',
        description: '스테인리스 표면과 패널 모서리, 조작부 주변을 세심하게 마감하고 시공 상태를 확인했습니다.',
        photos: [
          { src: 'assets/images/projects/project-2/hdept-case02-10-surface-finish-check.jpg', caption: '필름 부착면 세부 확인' },
          { src: 'assets/images/projects/project-2/hdept-case02-11-panel-edge-finish.jpg', caption: '패널 표면 마감 작업' },
          { src: 'assets/images/projects/project-2/hdept-case02-12-control-panel-finish.jpg', caption: '승강기 조작부 주변 마감' },
          { src: 'assets/images/projects/project-2/hdept-case02-13-protective-masking-detail.jpg', caption: '복잡한 모서리 부위 세부 작업' }
        ]
      },
      {
        title: '직원용 승강기 추가 시공 및 최종 결과',
        description: '최초 공용 승강기 시공 후 직원용 승강기 3대를 추가로 시공해 총 4대의 표면보호 작업을 마무리했습니다.',
        photos: [
          { src: 'assets/images/projects/project-2/hdept-case02-14-completed-elevator-corridor.jpg', caption: '시공 완료된 승강기 로비' },
          { src: 'assets/images/projects/project-2/hdept-case02-15-completed-elevator-interior.jpg', caption: '시공 완료된 승강기 내부' },
          { src: 'assets/images/projects/project-2/hdept-case02-16-completed-lobby.jpg', caption: '시공 완료된 승강기 출입부' }
        ]
      }
    ],
    beforeAfter: { before: '', after: '' }
  },
  {
    id: 'project-3',
    category: 'SEAH AINS BUILDING — ELEVATOR SURFACE PROTECTION',
    title: '세아아인스빌딩 승강기',
    summary: '새롭게 교체한 승강기의 유지관리와 표면 손상 예방을 위해 진행한 정밀 보호필름 시공 프로젝트',
    highlight: '새롭게 교체한 승강기, 그 가치를 오래도록 보호하다.',
    material: '신규 교체 승강기 내부 스테인리스 마감재',
    siteType: '서울특별시 세아아인스빌딩',
    scale: '승강기 총 3대',
    challenge: '승강기를 새롭게 교체한 뒤 내부 스테인리스 마감재의 유지관리와 장기적인 표면 손상 예방이 필요한 상황이었습니다. 기업 시설에 요구되는 시공 품질과 완성도를 확보하는 것도 중요한 과제였습니다.',
    solution: '현장 담당자와 여러 차례 사전 미팅을 진행해 요구사항을 확인한 후, 교체된 승강기 내부 스테인리스 마감재에 보호필름을 정밀하게 시공했습니다.',
    process: [
      '현장 담당자와 미팅을 통해 유지관리 요구사항 확인',
      '신규 교체 승강기 내부 구조와 시공 범위 확인',
      '스테인리스 마감재에 보호필름 부착',
      '버튼 주변과 모서리의 세부 마감 및 상태 점검'
    ],
    result: '총 3대의 승강기 표면보호 시공을 완료했으며, 높은 완성도로 고객사로부터 만족스러운 평가를 받았습니다.',
    client: '',
    naturalImages: true,
    photos: [
      { src: 'assets/images/projects/project-3/sgroup-case03-09-completed-interior-cover.jpg', caption: '완성된 승강기 내부' }
    ],
    story: [
      {
        title: '프로젝트 소개',
        description: '서울특별시 세아아인스빌딩의 신규 교체 승강기 표면보호 프로젝트입니다. 현장 담당자와 여러 차례 미팅을 진행해 유지관리와 표면 손상 예방에 대한 요구사항을 확인했습니다.',
        photos: [
          { src: 'assets/images/projects/project-3/sgroup-case03-02-elevator-lobby.jpg', caption: '승강기 로비 전경' }
        ]
      },
      {
        title: '신규 교체 승강기 및 내부 확인',
        description: '새롭게 교체된 승강기 내부 구조와 스테인리스 마감재 상태를 살펴보고 표면보호가 필요한 작업 범위를 확인했습니다.',
        photos: [
          { src: 'assets/images/projects/project-3/sgroup-case03-03-replaced-elevator-interior.jpg', caption: '신규 교체 승강기 내부 전경' },
          { src: 'assets/images/projects/project-3/sgroup-case03-08-elevator-interior-context.jpg', caption: '승강기 내부 마감재 모습' }
        ]
      },
      {
        title: '스테인리스 보호필름 부착',
        description: '현장 구조와 마감재에 맞춰 보호필름을 부착하고 패널 면을 따라 밀착 작업을 진행했습니다.',
        photos: [
          { src: 'assets/images/projects/project-3/sgroup-case03-04-panel-area-detail.jpg', caption: '패널 부위 세부 작업' },
          { src: 'assets/images/projects/project-3/sgroup-case03-05-film-application-wide.jpg', caption: '승강기 내부 필름 부착 작업' },
          { src: 'assets/images/projects/project-3/sgroup-case03-06-film-application-squeegee.jpg', caption: '필름 밀착 작업' }
        ]
      },
      {
        title: '버튼 주변과 모서리 정밀 마감',
        description: '승강기 버튼 주변과 복잡한 모서리 부위를 세밀하게 다듬어 마감 완성도를 높였습니다.',
        photos: [
          { src: 'assets/images/projects/project-3/sgroup-case03-07-film-application-panel.jpg', caption: '패널 필름 세부 부착' },
          { src: 'assets/images/projects/project-3/sgroup-case03-11-panel-edge-work.jpg', caption: '패널 모서리 작업' },
          { src: 'assets/images/projects/project-3/sgroup-case03-12-button-panel-detail.jpg', caption: '승강기 버튼 주변 마감' }
        ]
      },
      {
        title: '세부 마감 및 품질 확인',
        description: '스테인리스 표면과 조작부 주변을 정리하고 시공 상태를 점검했습니다.',
        photos: [
          { src: 'assets/images/projects/project-3/sgroup-case03-10-surface-finishing.jpg', caption: '스테인리스 패널 표면 마감' },
          { src: 'assets/images/projects/project-3/sgroup-case03-14-control-panel-finish.jpg', caption: '조작부 주변 세부 확인' }
        ]
      },
      {
        title: '최종 완성 결과',
        description: '총 3대의 승강기 내부 스테인리스 마감재에 보호필름 시공을 완료했습니다. 완성도 높은 마감으로 고객사로부터 만족스러운 평가를 받았습니다.',
        photos: [
          { src: 'assets/images/projects/project-3/sgroup-case03-09-completed-interior-cover.jpg', caption: '시공 완료된 승강기 내부' },
          { src: 'assets/images/projects/project-3/sgroup-case03-13-completed-elevator-interior.jpg', caption: '완성된 승강기 내부 전경' },
          { src: 'assets/images/projects/project-3/sgroup-case03-15-completed-elevator-car.jpg', caption: '승강기 내부 최종 모습' }
        ]
      }
    ],
    beforeAfter: { before: '', after: '' }
  },
  {
    id: 'project-4',
    category: '공동주택 공용시설 보호필름 시공',
    title: '경기 공동주택 승강기 표면보호',
    summary: '승강기 교체 이후 깨끗한 시설 환경 유지를 위해 아파트 및 공용시설 승강기 총 11대 시공',
    highlight: '주민들이 함께 사용하는 공간, 새 승강기의 깨끗함을 오래도록.',
    material: '교체된 승강기 내부 마감재',
    siteType: '경기도 공동주택 시설',
    scale: '아파트 승강기 10대 · 공용시설 승강기 1대',
    challenge: '승강기 교체 이후 깨끗하게 정비된 내부 마감재를 유지하고, 일상적인 사용 과정에서 발생할 수 있는 스크래치와 오염을 예방하고자 했습니다.',
    solution: '공동주택 승강기의 사용 환경과 내부 마감재 특성을 고려해 표면보호필름을 시공하고 세부 부위를 꼼꼼하게 마감했습니다.',
    process: [
      '교체된 승강기 내부 마감재와 작업 범위 확인',
      '시공 부위 정리 및 보호필름 부착 준비',
      '승강기 내부 패널에 보호필름 부착',
      '버튼 주변과 모서리 세부 마감',
      '아파트 승강기 10대와 공용시설 승강기 1대 시공'
    ],
    result: '아파트 승강기 10대와 공용시설 승강기 1대, 총 11대의 시공을 완료했습니다. 여러 세대가 함께 사용하는 공간의 특성을 고려해 균일한 시공 품질과 세심한 마감에 집중했습니다.',
    client: '',
    naturalImages: true,
    photos: [
      { src: 'assets/images/projects/project-4/dongtan-case04-02-elevator-interior-wide.jpg', caption: '시공 완료된 승강기 내부' }
    ],
    story: [
      {
        title: '단지 및 현장 전경',
        description: '경기도 공동주택의 승강기 표면보호 프로젝트입니다. 입주민들이 함께 사용하는 승강기와 공용시설의 깨끗한 환경 유지를 위해 시공을 진행했습니다.',
        photos: []
      },
      {
        title: '승강기 교체 후 내부 모습',
        description: '새롭게 교체된 승강기 내부 마감재를 확인하고, 일상적인 사용에 따른 스크래치와 오염을 예방하기 위한 표면보호 작업을 준비했습니다.',
        photos: [
          { src: 'assets/images/projects/project-4/dongtan-case04-02-elevator-interior-wide.jpg', caption: '교체된 승강기 내부 전경' },
          { src: 'assets/images/projects/project-4/dongtan-case04-03-interior-finish.jpg', caption: '승강기 내부 마감재 모습' }
        ]
      },
      {
        title: '보호필름 부착 준비 및 패널 작업',
        description: '승강기 내부 패널의 형태와 마감 부위에 맞춰 보호필름을 부착하는 작업을 진행했습니다.',
        photos: [
          { src: 'assets/images/projects/project-4/dongtan-case04-04-film-application-detail.jpg', caption: '조작부 주변 필름 작업' },
          { src: 'assets/images/projects/project-4/dongtan-case04-05-panel-edge-work.jpg', caption: '패널과 손잡이 주변 세부 작업' }
        ]
      },
      {
        title: '승강기 내부 보호필름 부착',
        description: '내부 패널과 출입부 주변에 보호필름을 부착하고 표면에 맞춰 밀착 작업을 진행했습니다.',
        photos: [
          { src: 'assets/images/projects/project-4/dongtan-case04-06-elevator-panel-application.jpg', caption: '승강기 패널 필름 작업' },
          { src: 'assets/images/projects/project-4/dongtan-case04-07-interior-film-process.jpg', caption: '승강기 내부 필름 부착 과정' }
        ]
      },
      {
        title: '버튼 주변과 모서리 세부 마감',
        description: '조작부와 주변 패널의 세부 부위를 확인하며 꼼꼼하게 마감했습니다.',
        photos: [
          { src: 'assets/images/projects/project-4/dongtan-case04-08-button-area-work.jpg', caption: '버튼 주변 세부 시공' }
        ]
      },
      {
        title: '완성된 승강기 내부',
        description: '승강기 내부 패널의 보호필름 시공을 마무리하고 세부 마감 상태를 확인했습니다.',
        photos: [
          { src: 'assets/images/projects/project-4/dongtan-case04-09-completed-elevator-interior.jpg', caption: '완성된 승강기 내부' },
          { src: 'assets/images/projects/project-4/dongtan-case04-10-completed-panel-view.jpg', caption: '승강기 내부 패널 마감' }
        ]
      },
      {
        title: '공용시설을 포함한 총 11대 시공',
        description: '아파트 승강기 10대와 공용시설 승강기 1대, 총 11대의 시공을 완료했습니다. 여러 세대가 함께 사용하는 공간의 특성을 고려해 균일한 시공 품질과 세심한 마감에 집중했습니다.',
        photos: [
          { src: 'assets/images/projects/project-4/dongtan-case04-11-finished-interior-panel.jpg', caption: '승강기 내부 마감 상세' },
          { src: 'assets/images/projects/project-4/dongtan-case04-12-common-facility-view.jpg', caption: '입주민 공동 이용시설 전경' }
        ]
      }
    ],
    beforeAfter: { before: '', after: '' }
  },
  {
    id: 'project-5',
    category: 'POONGMOON HIGH SCHOOL — ELEVATOR SURFACE PROTECTION',
    title: '강남 풍문고등학교 승강기',
    summary: '교육시설 승강기 2대 표면보호 시공',
    highlight: '최초 1대 시공 후 만족을 바탕으로 추가 1대 의뢰',
    material: '승강기 표면보호 필름',
    siteType: '서울 강남구 풍문고등학교 교육시설',
    scale: '승강기 총 2대',
    projectFacts: [
      ['PROJECT TYPE', 'Educational Facility'],
      ['APPLICATION', 'Elevator Surface Protection'],
      ['SCOPE', '2 Elevators'],
      ['LOCATION', 'Gangnam-gu, Seoul']
    ],
    photos: [
      { src: 'assets/images/projects/project-5/cover-completed-elevator.webp', caption: '시공 완료된 승강기 내부' }
    ],
    overviewTitle: '교육시설 승강기 표면보호',
    overview: '학생과 교직원의 이용이 많은 강남 풍문고등학교 교육시설의 승강기 표면을 보호하고 쾌적한 시설 환경을 유지하기 위해 진행된 프로젝트입니다.',
    challenge: '학생과 교직원의 이용이 많은 환경에서 승강기 표면을 보호하고 시설을 쾌적하게 유지하는 것이 과제였습니다.',
    solution: '최초 1대의 승강기 보호필름 시공 후 작업 결과에 대한 높은 만족도를 바탕으로 추가 1대의 시공을 의뢰받았습니다.',
    process: [
      '최초 1대 승강기 보호필름 시공',
      '시공 결과에 대한 높은 만족도를 바탕으로 추가 1대 의뢰',
      '정밀한 시공과 완성도 높은 마감'
    ],
    result: '정밀한 시공과 완성도 높은 마감을 통해 총 2대의 승강기 표면보호 프로젝트를 성공적으로 마무리했습니다.',
    overviewPhotos: [
      { src: 'assets/images/projects/project-5/01-school-context.webp', caption: '교육시설 외부 전경' }
    ],
    naturalImages: true,
    compactGallery: true,
    publicationNotes: [
      'CARAND FILM 사업 운영 당시 수행한 시공 경험이며, SURFACE ALPHA 브랜드로 신규 계약한 실적은 아닙니다.'
    ],
    story: [
      { description: '', photos: [] },
      {
        title: '현장과 시공 전 상태',
        photos: [
          { src: 'assets/images/projects/project-5/02-elevator-lobby.webp', caption: '시공 대상 승강기 외부 전경' },
          { src: 'assets/images/projects/project-5/03-before-surface.webp', caption: '시공 전 승강기 표면' }
        ]
      },
      {
        title: '보호필름 시공과 정밀 마감',
        photos: [
          { src: 'assets/images/projects/project-5/04-film-application.webp', caption: '승강기 패널 보호필름 부착' },
          { src: 'assets/images/projects/project-5/05-protective-masking.webp', caption: '시공 중 승강기 내부 보호' },
          { src: 'assets/images/projects/project-5/06-protection-detail.webp', caption: '손잡이 주변 보호 작업' },
          { src: 'assets/images/projects/project-5/07-panel-application.webp', caption: '패널 표면 필름 시공' },
          { src: 'assets/images/projects/project-5/08-control-panel-detail.webp', caption: '조작부 주변 정밀 작업' },
          { src: 'assets/images/projects/project-5/09-panel-surface-detail.webp', caption: '승강기 패널 표면 상세' },
          { src: 'assets/images/projects/project-5/10-panel-edge-detail.webp', caption: '패널 접합부 마감 상세' },
          { src: 'assets/images/projects/project-5/11-film-application-detail.webp', caption: '보호필름 부착 중 표면 상태' }
        ]
      },
      {
        title: '시공 완료',
        photos: [
          { src: 'assets/images/projects/project-5/12-completed-elevator.webp', caption: '시공 완료된 승강기 내부' }
        ]
      }
    ],
    beforeAfter: { before: '', after: '' }
  },
  {
    id: 'project-6',
    category: 'KOREA UNIVERSITY ALUMNI HALL — ELEVATOR SURFACE PROTECTION',
    title: '고려대학교 교우회관 승강기',
    summary: '교육 및 기관시설 승강기 1대 표면보호 시공',
    highlight: '까다로운 공사 절차와 제한된 일정에 맞춘 정밀 시공',
    material: '승강기 표면보호 필름',
    siteType: '서울 성북구 교육 및 기관시설',
    scale: '승강기 1대',
    projectFacts: [
      ['PROJECT TYPE', 'Educational & Institutional Facility'],
      ['APPLICATION', 'Elevator Surface Protection'],
      ['SCOPE', '1 Elevator'],
      ['LOCATION', 'Seongbuk-gu, Seoul']
    ],
    photos: [
      { src: 'assets/images/projects/project-6/cover-elevator-finish.webp', caption: '완성된 승강기 내부와 조작부' }
    ],
    overviewTitle: '교육 및 기관시설 승강기 표면보호',
    overview: '고려대학교 교우회관 승강기의 쾌적한 이용 환경과 시설물의 장기적인 가치 보존을 위해 진행된 표면보호 프로젝트입니다.',
    challenge: '시설물의 관리와 보존을 중요하게 생각한 후원자의 요청으로 전문 시공업체를 찾는 과정에서 의뢰받았습니다.',
    solution: '까다로운 공사 절차와 제한된 시공 일정에 맞춰 체계적으로 현장에 대응하고 정밀 시공을 진행했습니다.',
    process: [
      '시설물 관리와 보존을 고려한 시공 요청 대응',
      '공사 절차와 제한된 시공 일정에 맞춘 현장 대응',
      '승강기 표면보호 필름 정밀 시공',
      '완성도 높은 마감 확인'
    ],
    result: '까다로운 공사 절차와 제한된 시공 일정에도 체계적인 현장 대응과 정밀한 시공을 통해 높은 만족도로 프로젝트를 마무리했습니다.',
    overviewPhotos: [
      { src: 'assets/images/projects/project-6/01-building-context.webp', caption: '교우회관 건물 외부 전경' },
      { src: 'assets/images/projects/project-6/02-elevator-entry.webp', caption: '승강기 출입구 전경' }
    ],
    naturalImages: true,
    compactGallery: true,
    publicationNotes: [
      '기존 카앤필름 홈페이지에 게시된 실제 시공 사진을 사용한 사례이며, SURFACE ALPHA 브랜드로 신규 계약한 실적은 아닙니다.'
    ],
    story: [
      {
        description: '',
        photos: [
          { src: 'assets/images/projects/project-6/03-elevator-protection-preparation.webp', caption: '승강기 내부 보호 작업' },
          { src: 'assets/images/projects/project-6/04-protected-elevator-entry.webp', caption: '승강기 출입구 보호 작업' },
          { src: 'assets/images/projects/project-6/05-elevator-interior-panels.webp', caption: '승강기 내부 패널과 손잡이 전경' },
          { src: 'assets/images/projects/project-6/06-panel-and-handrail-detail.webp', caption: '내부 패널과 손잡이 주변 마감' },
          { src: 'assets/images/projects/project-6/07-control-panel-finish.webp', caption: '조작부 패널 정밀 마감' },
          { src: 'assets/images/projects/project-6/08-handrail-joint-detail.webp', caption: '손잡이 연결부 마감 상세' },
          { src: 'assets/images/projects/project-6/09-panel-surface-detail.webp', caption: '하단 패널과 손잡이 주변 마감' }
        ]
      },
      {
        title: '시공 완료',
        description: '승강기 내부 표면보호 시공을 마무리했습니다.',
        photos: [
          { src: 'assets/images/projects/project-6/10-completed-interior.webp', caption: '시공 완료된 승강기 내부 전경' }
        ]
      }
    ],
    beforeAfter: { before: '', after: '' }
  },
  {
    id: 'project-7',
    category: 'SPEED GATE SURFACE PROTECTION',
    title: '용산 이태원 기업 사옥',
    summary: '기업 사옥 스피드게이트 표면보호 시공',
    highlight: '기업의 첫인상을 결정하는 공간, 표면보호의 새로운 가치.',
    material: '스피드게이트 스테인리스 표면',
    siteType: '서울 용산구 이태원 기업 시설물',
    scale: '스피드게이트',
    projectFacts: [
      ['PROJECT TYPE', 'Corporate Facility'],
      ['APPLICATION', 'Speed Gate Surface Protection'],
      ['SCOPE', 'Speed Gate'],
      ['LOCATION', 'Itaewon, Yongsan-gu, Seoul']
    ],
    photos: [
      { src: 'assets/images/projects/project-7/cover-speed-gate.webp', caption: '스피드게이트와 출입 공간 전경' }
    ],
    overviewTitle: '기업 스피드게이트 표면보호',
    overview: '임직원과 방문객의 출입이 빈번한 스피드게이트는 반복적인 접촉으로 인해 지문과 얼룩이 쉽게 발생하는 시설물입니다. 기업의 첫인상을 결정하는 출입 공간의 청결한 외관을 유지하기 위해 전문 표면보호 시공을 진행했습니다. 기존 시설물의 디자인을 유지하면서 지문과 얼룩으로 인한 관리 부담을 줄이고, 한층 쾌적한 출입 환경을 구현했습니다.',
    challenge: '임직원과 방문객의 출입이 빈번해 스피드게이트 표면에 지문과 얼룩이 반복적으로 발생하고, 출입 공간의 청결한 외관을 지속적으로 관리해야 했습니다.',
    solution: '기존 스피드게이트의 디자인과 사용 환경을 고려해 표면보호 시공을 진행했습니다. 표면 오염과 접촉 흔적에 따른 관리 부담을 줄이고 시설물의 미관을 유지하는 데 중점을 두었습니다.',
    process: [
      '시공 전 표면 상태와 오염 발생 부위 확인',
      '출입 시설의 사용 환경을 고려한 표면 준비',
      '기존 디자인을 유지하며 표면보호 시공 진행',
      '시공 부위의 외관과 마감 상태 확인'
    ],
    result: '스피드게이트의 기존 디자인을 유지하며 표면보호 시공을 마무리했습니다. 반복적인 접촉으로 발생하는 지문과 얼룩의 관리 부담을 줄이고, 쾌적한 출입 공간을 유지할 수 있도록 정돈했습니다.',
    overviewPhotos: [
      { src: 'assets/images/projects/project-7/cover-speed-gate.webp', caption: '스피드게이트가 설치된 기업 출입 공간' },
      { src: 'assets/images/projects/project-7/01-before-fingerprint-marks.webp', caption: '시공 전 표면에 남은 지문과 얼룩' },
      { src: 'assets/images/projects/project-7/02-before-gate-condition.webp', caption: '시공 전 스피드게이트 표면 상태' }
    ],
    naturalImages: true,
    compactGallery: true,
    story: [
      {
        description: '',
        photos: [
          { src: 'assets/images/projects/project-7/03-surface-protection-process.webp', caption: '스피드게이트 표면 보호 작업 과정' }
        ]
      },
      {
        title: '시공 완료',
        description: '기존 스피드게이트 디자인을 유지하면서 표면보호 시공을 완료했습니다.',
        photos: [
          { src: 'assets/images/projects/project-7/04-completed-gate-surface.webp', caption: '시공 완료된 게이트 상부 표면' },
          { src: 'assets/images/projects/project-7/05-completed-surface-detail.webp', caption: '시공 완료된 스테인리스 표면' },
          { src: 'assets/images/projects/project-7/06-completed-gate-detail.webp', caption: '완료된 스피드게이트와 표면 마감' }
        ]
      }
    ],
    beforeAfter: { before: '', after: '' }
  },
  {
    id: 'project-8',
    caseNumber: 8,
    category: 'RECEPTION DESK SURFACE PROTECTION',
    title: '업무시설 스테인리스 안내데스크',
    summary: '업무시설 안내데스크의 디자인과 소재 가치를 지키는 표면보호 시공',
    highlight: '공간의 첫인상을 결정하는 안내데스크 표면보호.',
    material: '스테인리스',
    siteType: '업무시설',
    scale: '스테인리스 안내데스크',
    projectFacts: [
      ['PROJECT TYPE', 'Office Facility'],
      ['APPLICATION', 'Reception Desk Surface Protection'],
      ['SCOPE', 'Stainless Steel Reception Desk']
    ],
    photos: [
      { src: 'assets/images/projects/project-8/cover-reception-desk.webp', caption: '업무시설 스테인리스 안내데스크' }
    ],
    overviewTitle: '업무시설 스테인리스 안내데스크 표면보호',
    overview: '방문객을 맞이하는 스테인리스 안내데스크의 디자인과 소재 가치를 유지하기 위한 표면보호 프로젝트입니다. 반복적인 접촉과 사용으로 발생할 수 있는 스크래치 및 표면 손상을 예방하고, 스테인리스 본연의 고급스러운 질감을 유지할 수 있도록 전문 보호필름 시공을 진행했습니다.',
    challenge: '방문객이 반복적으로 접촉하고 사용하는 안내데스크의 스크래치와 표면 손상을 예방하면서 스테인리스 본연의 질감을 유지하는 것이 중요했습니다.',
    solution: '안내데스크의 디자인과 소재 가치를 유지할 수 있도록 스테인리스 표면에 전문 보호필름 시공을 진행했습니다.',
    process: [
      '안내데스크 표면 상태와 소재 확인',
      '스테인리스 안내데스크 표면보호 시공',
      '마감 상태와 소재 본연의 질감 점검'
    ],
    result: '반복적인 접촉과 사용으로 발생할 수 있는 스크래치 및 표면 손상을 예방하고, 스테인리스 본연의 고급스러운 질감을 유지할 수 있도록 표면보호 시공을 마무리했습니다.',
    overviewPhotos: [
      { src: 'assets/images/projects/project-8/01-reception-desk-worktop.webp', caption: '안내데스크 상판 표면보호 시공' }
    ],
    naturalImages: true,
    compactGallery: true,
    story: [
      {
        description: '',
        photos: [
          { src: 'assets/images/projects/project-8/02-precision-edge-work.webp', caption: '스테인리스 안내데스크 모서리 정밀 시공' }
        ]
      },
      {
        title: '시공 완료',
        description: '안내데스크의 디자인과 스테인리스 본연의 질감을 유지하며 표면보호 시공을 마무리했습니다.',
        photos: [
          { src: 'assets/images/projects/project-8/03-stainless-finish-detail.webp', caption: '시공 후 스테인리스 표면 디테일' }
        ]
      }
    ],
    beforeAfter: { before: '', after: '' }
  },
  {
    id: 'project-9',
    caseNumber: 9,
    category: 'STAINLESS STEEL SURFACE PROTECTION',
    title: '강남 논현동 엔터테인먼트 업무시설',
    summary: '스테인리스 가구의 질감과 디자인을 유지하고 표면 손상을 예방하는 보호필름 시공',
    highlight: '고급 인테리어 공간의 디자인과 소재 가치를 보존하는 전문 표면보호 기술.',
    material: '스테인리스',
    siteType: '서울 강남구 논현동 엔터테인먼트 업무시설',
    scale: '스테인리스 상판 가구',
    projectFacts: [
      ['PROJECT TYPE', 'Entertainment Workplace'],
      ['APPLICATION', 'Stainless Steel Surface Protection'],
      ['SCOPE', 'Stainless Steel Countertop Furniture'],
      ['LOCATION', 'Nonhyeon-dong, Gangnam-gu, Seoul']
    ],
    photos: [
      { src: 'assets/images/projects/project-9/cover-stainless-furniture.webp', caption: '스테인리스 상판 가구와 실내 전경' }
    ],
    overviewTitle: '스테인리스 가구 표면보호',
    overview: '방송 촬영 및 임직원 업무공간으로 활용될 예정인 강남 논현동 엔터테인먼트 시설의 스테인리스 가구 표면보호 프로젝트입니다. 스테인리스 소재 본연의 질감과 고급스러운 디자인을 유지하면서 반복적인 사용으로 발생할 수 있는 스크래치와 표면 손상을 예방하기 위해 전문 보호필름 시공을 진행했습니다. 소재의 특성과 가구의 구조를 고려한 정밀 시공으로 완성도 높은 마감을 구현했습니다.',
    challenge: '스테인리스 소재의 질감과 가구 디자인을 유지하면서 반복적인 사용으로 생길 수 있는 스크래치와 표면 손상을 예방하는 것이 중요했습니다.',
    solution: '스테인리스 상판 가구의 구조와 소재 특성을 고려해 보호필름 시공을 진행했습니다. 기존 표면 디자인을 유지하고 정밀한 마감을 구현하는 데 중점을 두었습니다.',
    process: [
      '가구의 상판과 마감 구조 확인',
      '스테인리스 표면 준비 및 보호필름 부착',
      '상판 가장자리와 접합부 정밀 시공',
      '시공 부위의 외관 및 마감 상태 점검'
    ],
    result: '스테인리스 상판 가구의 표면보호 시공을 마무리했습니다. 소재 본연의 질감과 가구 디자인을 유지하면서 사용 과정에서 발생할 수 있는 스크래치와 표면 손상을 예방할 수 있도록 정밀하게 마감했습니다.',
    overviewPhotos: [
      { src: 'assets/images/projects/project-9/01-overall-interior.webp', caption: '업무시설 내부와 시공 대상 가구' },
      { src: 'assets/images/projects/project-9/02-stainless-tabletop-detail.webp', caption: '스테인리스 상판 가구의 표면' }
    ],
    naturalImages: true,
    compactGallery: true,
    story: [
      {
        description: '',
        photos: [
          { src: 'assets/images/projects/project-9/03-film-application-table.webp', caption: '스테인리스 상판 보호필름 시공 과정' },
          { src: 'assets/images/projects/project-9/04-edge-detail-work.webp', caption: '스테인리스 마감부 정밀 시공' },
          { src: 'assets/images/projects/project-9/05-precision-finish.webp', caption: '공구를 활용한 표면 마감 작업' }
        ]
      },
      {
        title: '시공 완료',
        description: '스테인리스 상판 가구의 질감과 디자인을 유지하며 정밀한 표면보호 마감을 완료했습니다.',
        photos: [
          { src: 'assets/images/projects/project-9/06-completed-cabinet-surface.webp', caption: '스테인리스 상판 가구 시공 완료' },
          { src: 'assets/images/projects/project-9/07-completed-kitchen-surface.webp', caption: '스테인리스 주방 가구 표면 시공 완료' },
          { src: 'assets/images/projects/project-9/08-completed-island-surface.webp', caption: '시공 완료된 스테인리스 상판' }
        ]
      }
    ],
    beforeAfter: { before: '', after: '' }
  },
  {
    id: 'project-10',
    caseNumber: 10,
    category: 'PREMIUM STAINLESS STEEL & FURNITURE',
    title: '프리미엄 스테인리스 주방 및 가구',
    summary: '프리미엄 주방과 맞춤형 가구의 소재 가치를 지키는 표면보호 포트폴리오',
    highlight: '고급 공간의 가치를 지키는 전문 표면보호 기술.',
    material: '스테인리스',
    siteType: '프리미엄 주거공간 및 고급 맞춤형 가구',
    scale: '프리미엄 주방, 아일랜드, 맞춤형 가구',
    projectFacts: [
      ['PROJECT TYPE', 'Premium Kitchen & Furniture Portfolio'],
      ['APPLICATION', 'Stainless Steel Surface Protection'],
      ['SCOPE', 'Premium Kitchens, Islands & Custom Furniture'],
      ['COLLABORATION', 'Stainless Steel Manufacturers & Interior Firms']
    ],
    photos: [
      { src: 'assets/images/projects/project-10/cover-premium-stainless-kitchen.webp' }
    ],
    overviewTitle: '프리미엄 스테인리스 주방 및 가구',
    overview: '스테인리스 전문 제조사 및 인테리어 업체와의 지속적인 협업을 통해 프리미엄 주거공간과 고급 맞춤형 가구의 표면보호 시공을 진행하고 있습니다. 다양한 고급 현장에서 축적한 시공 경험을 바탕으로 소재 본연의 아름다움과 디자인 가치를 보호합니다.',
    challenge: '프리미엄 주방과 맞춤형 가구의 스테인리스 표면이 가진 고유한 질감과 디자인 가치를 유지하면서, 사용 과정에서 발생할 수 있는 표면 손상을 예방하는 것이 중요합니다.',
    solution: '각 공간과 가구의 소재 및 구조를 고려해 스테인리스 주방, 아일랜드, 맞춤형 가구에 전문 표면보호 시공을 적용합니다.',
    process: [
      '가구의 소재와 구조 확인',
      '사용 환경과 디자인에 맞춘 표면보호 시공',
      '마감 상태와 소재 고유의 질감 점검'
    ],
    result: '다양한 고급 현장의 시공 경험과 지속적인 협업을 바탕으로 프리미엄 주거공간과 맞춤형 가구의 소재 본연의 아름다움과 디자인 가치를 보호합니다.',
    overviewPhotos: [
      { src: 'assets/images/projects/project-10/cover-premium-stainless-kitchen.webp' },
      { src: 'assets/images/projects/project-10/01-finished-kitchen-island.webp' },
      { src: 'assets/images/projects/project-10/02-long-kitchen-island.webp' },
      { src: 'assets/images/projects/project-10/03-premium-kitchen-surface.webp' },
      { src: 'assets/images/projects/project-10/04-custom-island-overview.webp' },
      { src: 'assets/images/projects/project-10/05-stainless-sink-counter.webp' },
      { src: 'assets/images/projects/project-10/06-custom-stainless-island.webp' },
      { src: 'assets/images/projects/project-10/07-open-kitchen-interior.webp' },
      { src: 'assets/images/projects/project-10/08-edge-finish-detail.webp' },
      { src: 'assets/images/projects/project-10/09-modern-stainless-worktop.webp' },
      { src: 'assets/images/projects/project-10/10-island-surface-process.webp' },
      { src: 'assets/images/projects/project-10/11-built-in-stainless-cabinet.webp' },
      { src: 'assets/images/projects/project-10/12-island-surface-detail.webp' },
      { src: 'assets/images/projects/project-10/13-long-counter-surface.webp' },
      { src: 'assets/images/projects/project-10/14-kitchen-counter-protection.webp' },
      { src: 'assets/images/projects/project-10/15-custom-island-angle.webp' },
      { src: 'assets/images/projects/project-10/16-stainless-surface-detail.webp' },
      { src: 'assets/images/projects/project-10/17-kitchen-surface-process.webp' },
      { src: 'assets/images/projects/project-10/18-precision-protection-work.webp' },
      { src: 'assets/images/projects/project-10/19-custom-kitchen-finish.webp' }
    ],
    naturalImages: true,
    compactGallery: true,
    story: [
      { description: '', photos: [] }
    ],
    beforeAfter: { before: '', after: '' }
  },
  {
    id: 'project-11',
    caseNumber: 11,
    category: 'PREMIUM APPLIANCE SURFACE PROTECTION',
    title: '프리미엄 가전제품 표면보호',
    summary: '프리미엄 냉장고와 식기세척기의 디자인과 소재 가치를 지키는 표면보호 시공',
    highlight: '프리미엄 제품의 디자인과 소재 가치를 보호합니다.',
    material: '프리미엄 가전제품 외장 표면',
    siteType: '국내외 프리미엄 가전제품',
    scale: '냉장고 및 식기세척기',
    projectFacts: [
      ['PROJECT TYPE', 'Premium Appliance Portfolio'],
      ['APPLICATION', 'Premium Refrigerator & Dishwasher Surface Protection'],
      ['SCOPE', 'Premium Refrigerators & Dishwashers'],
      ['BRAND EXPERIENCE', '가게나우 (Gaggenau) · 피아바 (Fhiaba) · LG 시그니처 (LG SIGNATURE)']
    ],
    photos: [
      { src: 'assets/images/projects/project-11/cover-premium-appliances.webp', caption: '프리미엄 가전제품 표면보호 시공' }
    ],
    overviewTitle: '프리미엄 가전제품 표면보호',
    overview: '가게나우(Gaggenau), 피아바(Fhiaba), LG 시그니처(LG SIGNATURE) 등 국내외 프리미엄 가전제품의 전문 표면보호 시공 사례입니다. 제품 고유의 디자인과 소재 특성을 고려한 정밀 시공을 통해 일상적인 사용으로 발생할 수 있는 스크래치와 표면 손상을 예방하고, 프리미엄 가전제품 본연의 아름다움을 유지합니다.',
    challenge: '프리미엄 냉장고와 식기세척기의 디자인과 소재 특성을 유지하면서 사용 과정에서 발생할 수 있는 스크래치와 표면 손상을 예방하는 것이 중요합니다.',
    solution: '제품별 외장 형태와 마감 특성을 고려해 전문 표면보호 시공을 진행했습니다.',
    process: [
      '제품 외장 형태와 표면 상태 확인',
      '시공 대상 표면 준비 및 보호필름 적용',
      '가장자리와 접합부 마감 상태 점검'
    ],
    result: '제품 고유의 디자인과 소재 가치를 유지할 수 있도록 프리미엄 가전제품 표면보호 시공을 마무리했습니다.',
    overviewPhotos: [
      { src: 'assets/images/projects/project-11/cover-premium-appliances.webp', caption: '프리미엄 가전제품 표면보호 시공' },
      { src: 'assets/images/projects/project-11/01-built-in-refrigerator.webp', caption: '프리미엄 냉장고 표면보호 시공' },
      { src: 'assets/images/projects/project-11/02-premium-drawer-appliance.webp', caption: '프리미엄 빌트인 가전 표면보호 시공' },
      { src: 'assets/images/projects/project-11/03-premium-dishwasher.webp', caption: '프리미엄 식기세척기 표면보호 시공' },
      { src: 'assets/images/projects/project-11/04-dishwasher-overview.webp', caption: '빌트인 가전제품 표면보호 시공' },
      { src: 'assets/images/projects/project-11/05-appliance-film-application.webp', caption: '가전제품 보호필름 시공 과정' },
      { src: 'assets/images/projects/project-11/06-precision-surface-protection.webp', caption: '가전제품 표면 정밀 시공 과정' },
      { src: 'assets/images/projects/project-11/07-edge-finish-detail.webp', caption: '가전제품 가장자리 정밀 마감' },
      { src: 'assets/images/projects/project-11/08-completed-refrigerator.webp', caption: '시공 완료된 프리미엄 냉장고' },
      { src: 'assets/images/projects/project-11/09-appliance-finish-detail.webp', caption: '프리미엄 가전제품 마감 디테일' }
    ],
    naturalImages: true,
    compactGallery: true,
    story: [
      { description: '', photos: [] }
    ],
    beforeAfter: { before: '', after: '' }
  },
  {
    id: 'project-12',
    caseNumber: 12,
    category: 'PREMIUM MARBLE SURFACE PROTECTION',
    title: '평창동 프리미엄 주거공간 대리석 표면보호',
    summary: '메인 주방과 세면대 등 다양한 대리석 표면의 소재 가치를 지키는 시공',
    highlight: '소재 본연의 아름다움과 가치를 보호합니다.',
    material: '대리석 (Marble)',
    siteType: '프리미엄 주거공간',
    scale: '메인 주방 상판·벽면 및 세면대 표면보호',
    projectFacts: [
      ['PROJECT TYPE', 'Premium Residential Space'],
      ['LOCATION', '서울 종로구 평창동'],
      ['APPLICATION', 'Premium Marble Surface Protection'],
      ['SCOPE', '메인 주방 상판·벽면 및 세면대']
    ],
    photos: [
      { src: 'assets/images/projects/project-12/cover-main-kitchen.webp', caption: '메인 주방의 대리석 상판과 공간 전경' }
    ],
    overviewTitle: '평창동 프리미엄 주거공간 대리석 표면보호',
    overview: '서울 평창동 프리미엄 주거공간의 대리석 표면보호 시공 사례입니다. 메인 주방의 대리석 상판과 벽면, 세면대 등 다양한 대리석 표면에 전문 보호필름 시공을 진행했습니다. 대리석 특유의 아름다운 무늬와 고급스러운 질감을 유지하면서 일상적인 사용으로 발생할 수 있는 스크래치와 오염, 표면 손상을 예방합니다. 스테인리스부터 고급 석재에 이르기까지 다양한 소재의 특성을 고려한 전문 표면보호 솔루션을 제공합니다.',
    challenge: '메인 주방의 대리석 상판과 벽면, 세면대 등 다양한 표면의 고유한 무늬와 고급스러운 질감을 유지하면서 일상적인 사용으로 발생할 수 있는 스크래치, 오염 및 표면 손상을 예방하는 것이 중요합니다.',
    solution: '주방 상판과 벽면, 세면대의 구조와 소재 특성을 고려해 대리석 표면에 전문 보호필름 시공을 진행했습니다.',
    process: [
      '주방 상판·벽면과 세면대를 포함한 대리석 표면 및 마감 상태 확인',
      '소재 특성에 맞춘 표면보호 시공',
      '시공 부위의 외관과 마감 상태 점검'
    ],
    result: '메인 주방과 세면대 등 다양한 대리석 표면에 소재 본연의 무늬와 질감을 고려한 정밀한 표면보호 시공을 마무리했습니다.',
    overviewPhotos: [
      { src: 'assets/images/projects/project-12/cover-main-kitchen.webp', caption: '메인 주방의 대리석 상판과 공간 전경' },
      { src: 'assets/images/projects/project-12/01-main-kitchen-film.webp', caption: '주방 대리석 벽면과 상판 시공 과정' },
      { src: 'assets/images/projects/project-12/02-kitchen-counter-overview.webp', caption: '주방 대리석 상판 보호필름 시공 부위' },
      { src: 'assets/images/projects/project-12/03-kitchen-surface-detail.webp', caption: '대리석 상판 표면과 보호필름 시공 디테일' },
      { src: 'assets/images/projects/project-12/04-kitchen-edge-detail.webp', caption: '주방 대리석 상판 가장자리 마감' },
      { src: 'assets/images/projects/project-12/cover-marble-vanity.webp', caption: '대리석 세면대 시공 전경' },
      { src: 'assets/images/projects/project-12/01-marble-vanity-overview.webp', caption: '대리석 세면대 표면 시공' },
      { src: 'assets/images/projects/project-12/02-marble-edge-detail.webp', caption: '대리석 모서리와 접합부 마감 디테일' },
      { src: 'assets/images/projects/project-12/03-marble-basin-overview.webp', caption: '대리석 세면대 상판 표면' },
      { src: 'assets/images/projects/project-12/04-marble-finish-detail.webp', caption: '대리석 표면보호 마감 디테일' }
    ],
    naturalImages: true,
    compactGallery: true,
    story: [
      { description: '', photos: [] }
    ],
    beforeAfter: { before: '', after: '' }
  },
  {
    id: 'project-13',
    caseNumber: 13,
    category: 'PREMIUM DESIGN FURNITURE PROTECTION',
    title: '프리미엄 디자인 가구 표면보호',
    summary: '프리미엄 디자인 가구의 소재와 디자인 가치를 보존하는 전문 시공',
    highlight: '디자인의 가치와 소재 본연의 아름다움을 보호합니다.',
    material: '대리석 및 다양한 가구 소재',
    siteType: '프리미엄 디자인 가구·수입 가구',
    scale: '프리미엄 디자인 가구 및 대리석 테이블',
    projectFacts: [
      ['PROJECT TYPE', 'Premium Design Furniture Portfolio'],
      ['APPLICATION', 'Premium Design Furniture Surface Protection'],
      ['SCOPE', 'Premium Tables & Designer Furniture'],
      ['DESIGN EXPERIENCE', '사리넨 테이블 (Saarinen Table) · 자노타 알루나지오 (Zanotta Allunaggio) · 프리미엄 대리석 테이블 (Premium Marble Table) · 이탈리아 프리미엄 가구 (Italian Designer Furniture)']
    ],
    photos: [
      { src: 'assets/images/projects/project-13/cover-premium-table.webp', caption: '프리미엄 대리석 테이블과 디자인 가구 전경' }
    ],
    overviewTitle: '프리미엄 디자인 가구 표면보호',
    overview: '세계적인 디자인 가구와 프리미엄 수입 가구의 전문 표면보호 시공 사례입니다. 사리넨 테이블, 자노타 알루나지오를 비롯한 다양한 고급 디자인 가구에 소재의 특성과 제품의 구조를 고려한 정밀 표면보호 시공을 진행했습니다. 가구 고유의 디자인과 질감을 유지하면서 일상적인 사용으로 발생할 수 있는 스크래치와 표면 손상을 예방합니다.',
    challenge: '디자인 가구는 소재와 제품 구조가 서로 달라, 고유한 디자인과 질감을 유지하면서 반복적인 사용으로 발생할 수 있는 표면 손상을 예방하는 정밀한 시공이 중요합니다.',
    solution: '제품별 소재 특성과 구조를 고려해 표면에 맞는 보호필름 시공을 진행했습니다.',
    process: [
      '가구 소재와 시공 대상 표면의 구조 및 상태 확인',
      '제품 디자인과 소재 특성에 맞춘 표면보호 시공',
      '시공 부위의 외관과 가장자리 마감 상태 점검'
    ],
    result: '가구 고유의 디자인과 소재 본연의 질감을 고려한 정밀 표면보호 시공을 마무리했습니다.',
    overviewPhotos: [
      { src: 'assets/images/projects/project-13/cover-premium-table.webp', caption: '프리미엄 대리석 테이블과 디자인 가구 전경' },
      { src: 'assets/images/projects/project-13/01-marble-table-surface.webp', caption: '원형 테이블 표면과 소재의 질감' },
      { src: 'assets/images/projects/project-13/02-table-film-application.webp', caption: '테이블 표면보호 시공 과정' },
      { src: 'assets/images/projects/project-13/03-red-table-protection.webp', caption: '컬러 테이블 표면보호 시공 과정' },
      { src: 'assets/images/projects/project-13/04-design-seating-overview.webp', caption: '조형적 디자인 가구의 전체 형태' },
      { src: 'assets/images/projects/project-13/05-design-seating-detail.webp', caption: '디자인 가구 표면의 정밀 시공' },
      { src: 'assets/images/projects/project-13/06-marble-table-overview.webp', caption: '대리석 테이블 상판과 마감' },
      { src: 'assets/images/projects/project-13/07-table-edge-finish.webp', caption: '테이블 가장자리 마감 디테일' },
      { src: 'assets/images/projects/project-13/08-marble-furniture-perspective.webp', caption: '대리석 테이블과 디자인 의자' },
      { src: 'assets/images/projects/project-13/09-custom-furniture-surface.webp', caption: '대형 가구 표면 시공 공간 전경' }
    ],
    naturalImages: true,
    compactGallery: true,
    story: [
      { description: '', photos: [] }
    ],
    beforeAfter: { before: '', after: '' }
  }
];
