globalThis.SKILL_ATLAS = {
  "asOf": "2026-12-01",
  "clusters": [
    {
      "id": "pick",
      "name": "파지·이송"
    },
    {
      "id": "place",
      "name": "배치·방향 정렬"
    },
    {
      "id": "join",
      "name": "삽입·체결·탈착"
    },
    {
      "id": "flex",
      "name": "유연체·포장"
    },
    {
      "id": "dual",
      "name": "양팔 협응"
    },
    {
      "id": "flow",
      "name": "분류·키팅·적재"
    },
    {
      "id": "tool",
      "name": "공구·힘 제어"
    },
    {
      "id": "dose",
      "name": "액체·정량 공급"
    },
    {
      "id": "move",
      "name": "이동·라인 연동"
    },
    {
      "id": "check",
      "name": "검사·상태 검증"
    },
    {
      "id": "plan",
      "name": "작업 계획·복구"
    },
    {
      "id": "human",
      "name": "작업자 협업"
    },
    {
      "id": "show",
      "name": "비제조 시연"
    }
  ],
  "skills": [
    {
      "id": "pick-01",
      "name": "정형 부품 파지",
      "cluster": "pick",
      "importance": 3,
      "description": "위치가 확인된 단품을 잡아 미끄러짐 없이 들어 올린다.",
      "reason": "취출·조립·운반 전체에 반복되는 기본 동작.",
      "aliases": [
        "Object grasp",
        "Sheet-metal picking",
        "Battery cell grasp",
        "Carton grasp",
        "Container grasp",
        "Bottle and can grasp",
        "Bowl grasp",
        "Household object grasp",
        "Produce grasp"
      ],
      "cases": [
        "c13-1",
        "c24-1",
        "c43-1",
        "c33-1",
        "c16-2",
        "c10-5",
        "c42-2",
        "c7-1",
        "c1-5"
      ]
    },
    {
      "id": "pick-02",
      "name": "무작위 빈 피킹",
      "cluster": "pick",
      "importance": 3,
      "description": "혼재 빈의 대상과 파지점을 골라 이웃 부품을 방해하지 않고 단품을 꺼낸다.",
      "reason": "벌크 부품 투입과 다품종 피킹에서 정렬 공급기의 의존도를 줄인다.",
      "aliases": [
        "Random-pose grasping",
        "Random-pose box picking",
        "Bin retrieval"
      ],
      "cases": [
        "c5-4",
        "c43-2",
        "c5-1",
        "c37-1",
        "c15-3",
        "c45-16",
        "c32-2"
      ]
    },
    {
      "id": "pick-03",
      "name": "미세·박형·반사 부품 파지",
      "cluster": "pick",
      "importance": 3,
      "description": "작거나 얇거나 광택 있는 부품의 윤곽과 파지면을 찾아 안정적으로 잡는다.",
      "reason": "볼트·판금·전자부품에서 인식 실패나 복수 파지를 줄인다.",
      "aliases": [
        "Small-part picking",
        "Small-object grasp",
        "Thin-object grasp",
        "Reflective-object handling"
      ],
      "cases": [
        "c45-16",
        "c1-20",
        "c29-3"
      ]
    },
    {
      "id": "pick-04",
      "name": "취성 부품 파지·놓기",
      "cluster": "pick",
      "importance": 2,
      "description": "유리·취성 파트의 압력·충격을 제한하고 지정 위치에 안전하게 내려놓는다.",
      "reason": "유리·정밀부품 라인에서 유용하며 전용 그리퍼로 대응하는 공정도 많다.",
      "aliases": [
        "Fragile object grasp",
        "Fragile object placement"
      ],
      "cases": [
        "c1-22",
        "c17-1",
        "c13-4",
        "c20-2"
      ]
    },
    {
      "id": "pick-05",
      "name": "흡착 파지",
      "cluster": "pick",
      "importance": 2,
      "description": "흡착 가능한 면으로 접근해 밀봉과 유지를 확인한 뒤 들어 올린다.",
      "reason": "박스·판재·포드 피킹에 적합하며 재질과 공급 형태에 따라 사용이 제한된다.",
      "aliases": [
        "Suction pick"
      ],
      "cases": [
        "c23-1"
      ]
    },
    {
      "id": "pick-06",
      "name": "컨베이어 동기 추적·피킹",
      "cluster": "pick",
      "importance": 3,
      "description": "이동 중인 물체의 위치·속도에 동기화해 지정 구간 안에서 집는다.",
      "reason": "라인을 멈추지 않고 공급·분류해 택타임을 유지한다.",
      "aliases": [
        "Conveyor picking",
        "Moving-object grasping",
        "Moving-object tracking",
        "Repetitive logistics picking"
      ],
      "cases": [
        "c1-1",
        "c45-12",
        "c13-3",
        "c1-24",
        "c1-8"
      ]
    },
    {
      "id": "pick-07",
      "name": "협소한 랙·용기에서 취출",
      "cluster": "pick",
      "importance": 3,
      "description": "선반·용기 벽과 간섭하지 않는 경로로 대상 물체를 빼낸다.",
      "reason": "부품 공급, 자재 보관, 물류 피킹에 재사용된다.",
      "aliases": [
        "Shelf retrieval",
        "Constrained shelf retrieval",
        "Container retrieval",
        "Display retrieval",
        "Refrigerator retrieval",
        "Merchandise retrieval",
        "Floor-object retrieval",
        "Utensil retrieval",
        "Dish retrieval"
      ],
      "cases": [
        "c23-1",
        "c29-1",
        "c27-2",
        "c19-3",
        "c13-4",
        "c13-5",
        "c29-3",
        "c1-3",
        "c1-5",
        "c1-6",
        "c1-19"
      ]
    },
    {
      "id": "pick-08",
      "name": "다물체 동시 파지",
      "cluster": "pick",
      "importance": 2,
      "description": "한 그리퍼로 여러 물체를 안정적으로 유지하고 필요한 단위로 분리한다.",
      "reason": "사이클을 줄일 수 있으나 일반 조립은 단품 분리가 더 자주 필요하다.",
      "aliases": [
        "Multi-object grasp"
      ],
      "cases": [
        "c41-6"
      ]
    },
    {
      "id": "place-01",
      "name": "목표 위치에 놓기",
      "cluster": "place",
      "importance": 3,
      "description": "물체를 지정 위치로 옮겨 목표 영역 안에 내려놓고 안정적으로 놓였는지 확인한다.",
      "reason": "분류·공급·포장에 공통으로 반복되는 기본 동작.",
      "aliases": [
        "Targeted placement",
        "Container placement",
        "Box placement",
        "Appliance placement",
        "Parcel placement",
        "Plant placement",
        "Basket placement",
        "Food item placement",
        "Food placement",
        "Food transfer",
        "Tableware placement",
        "Vessel placement"
      ],
      "cases": [
        "c44-1",
        "c2-6",
        "c4-1",
        "c2-2",
        "c2-3",
        "c2-7",
        "c13-5",
        "c20-4",
        "c21-4",
        "c7-1",
        "c9-3",
        "c9-5",
        "c1-9"
      ]
    },
    {
      "id": "place-02",
      "name": "정밀 위치·방향 배치",
      "cluster": "place",
      "importance": 3,
      "description": "부품의 자세를 잡고 지정 좌표·방향의 허용 오차 안에 배치한다.",
      "reason": "PCB, 치공구, 후속 검사에서 위치·방향 오차가 재작업으로 이어진다.",
      "aliases": [
        "Precision placement",
        "Orientation-controlled placement",
        "PCB placement",
        "Cell placement",
        "Target-bin placement",
        "Shoe orientation",
        "Object reorientation / arrangement"
      ],
      "cases": [
        "c28-1",
        "c32-3",
        "c43-1",
        "c45-7",
        "c32-2",
        "c24-1",
        "c17-4",
        "c28-3"
      ]
    },
    {
      "id": "place-03",
      "name": "지그·랙에 안착",
      "cluster": "place",
      "importance": 3,
      "description": "지그·랙의 지지점과 가이드를 맞춰 간섭 없이 부품을 안착시킨다.",
      "reason": "치공구 공정 및 라인간 공급의 기준 자세를 재현한다.",
      "aliases": [
        "Fixture loading",
        "Constrained placement",
        "Shelf placement",
        "Shelf replenishment",
        "Dish rack placement"
      ],
      "cases": [
        "c23-2",
        "c13-1",
        "c29-2",
        "c33-1",
        "c17-1",
        "c17-4",
        "c1-7"
      ]
    },
    {
      "id": "place-04",
      "name": "라벨·문서 위치 맞추기",
      "cluster": "place",
      "importance": 2,
      "description": "라벨·태그·송장을 지정 위치에 정렬해 부착하거나 올바른 서류 위치에 넣는다.",
      "reason": "추적성·출하에서 자주 필요하나 전용 라벨러로 대체할 수 있다.",
      "aliases": [
        "Label placement",
        "Tag placement",
        "Document placement"
      ],
      "cases": [
        "c27-3",
        "c11-3",
        "c1-10"
      ]
    },
    {
      "id": "place-05",
      "name": "파지 자세 바꾸기",
      "cluster": "place",
      "importance": 3,
      "description": "놓기 전 작업물의 자세를 바꾸거나 내려놓고 재파지해 목표 방향을 만든다.",
      "reason": "부품 피딩·바코드 방향·재공정 투입에 공통으로 필요하다.",
      "aliases": [
        "Object reorientation"
      ],
      "cases": [
        "c1-11"
      ]
    },
    {
      "id": "place-06",
      "name": "손안 회전·손가락 재배치",
      "cluster": "place",
      "importance": 2,
      "description": "작업물을 놓지 않고 손가락 접점을 바꾸어 방향을 바꾼다.",
      "reason": "좁은 공간이나 고자유도 핸드에서 유용하며 재파지·지그로 대체 가능하다.",
      "aliases": [
        "In-hand rotation",
        "Finger repositioning"
      ],
      "cases": [
        "c41-5"
      ]
    },
    {
      "id": "join-01",
      "name": "맞물림 위치 찾기",
      "cluster": "join",
      "importance": 3,
      "description": "미세한 접촉을 사용해 구멍·가이드·상대 부품의 위치 오차를 보정한다.",
      "reason": "허용 오차가 작은 조립에서 걸림·파손·재시도를 줄인다.",
      "aliases": [
        "Contact-based alignment",
        "Guide alignment",
        "Part-to-fixture alignment",
        "Slot alignment"
      ],
      "cases": [
        "c13-1",
        "c13-2",
        "c27-1",
        "c18-1",
        "c45-3",
        "c45-8",
        "c45-10",
        "c22-1",
        "c21-1",
        "c22-2",
        "c1-12",
        "c1-13",
        "c1-7"
      ]
    },
    {
      "id": "join-02",
      "name": "강체 부품 삽입·안착",
      "cluster": "join",
      "importance": 3,
      "description": "부품을 가이드나 소켓에 삽입하고 목표 깊이·안착 상태에 도달한다.",
      "reason": "가전·자동차·배터리·전자 조립에 폭넓게 반복된다.",
      "aliases": [
        "Part insertion",
        "Module seating",
        "Battery module seating",
        "Drawer insertion",
        "Tab-slot mating"
      ],
      "cases": [
        "c21-1",
        "c45-8",
        "c22-1",
        "c21-2",
        "c11-3",
        "c30-3",
        "c1-12"
      ]
    },
    {
      "id": "join-03",
      "name": "커넥터·플러그 체결",
      "cluster": "join",
      "importance": 3,
      "description": "커넥터와 소켓의 방향을 맞춰 끼우고 안착·걸쇠 상태를 확인한다.",
      "reason": "자동차 하네스·전자제품의 대표 접촉 조립 공정이다.",
      "aliases": [
        "Connector insertion",
        "Plug insertion"
      ],
      "cases": [
        "c27-1",
        "c45-3",
        "c1-21",
        "c1-13"
      ]
    },
    {
      "id": "join-04",
      "name": "유연 케이블 유도·삽입",
      "cluster": "join",
      "importance": 3,
      "description": "늘어짐을 제어해 케이블 끝단의 자세를 유지하고 목표 홀·소켓에 넣는다.",
      "reason": "하네스·가전 제조에서 강체 삽입으로 해결할 수 없는 공정이다.",
      "aliases": [
        "Flexible cable insertion"
      ],
      "cases": [
        "c45-2",
        "c22-2",
        "c45-10"
      ]
    },
    {
      "id": "join-05",
      "name": "나사·볼트 회전 체결",
      "cluster": "join",
      "importance": 3,
      "description": "나사산을 맞물리게 한 뒤 지정 회전량이나 토크 기준을 충족한다.",
      "reason": "다양한 라인에서 반복되며 비스듬한 체결과 체결 누락을 예방한다.",
      "aliases": [
        "Thread engagement",
        "Rotational insertion",
        "Portafilter coupling",
        "Power-driver positioning"
      ],
      "cases": [
        "c1-14",
        "c1-15",
        "c45-3",
        "c17-3",
        "c11-1"
      ]
    },
    {
      "id": "join-06",
      "name": "걸기·후크 체결·해제",
      "cluster": "join",
      "importance": 2,
      "description": "고리·끈을 걸이 위치에 맞춰 걸거나 당김 방향을 제어해 해제한다.",
      "reason": "차량 부품·톤백·의류 등 반복 공정에서 유용한 특화 동작이다.",
      "aliases": [
        "Metal hook latching",
        "Cable loop hooking",
        "Strap / ton-bag hanging",
        "Unhooking"
      ],
      "cases": [
        "c45-4",
        "c20-2",
        "c45-1",
        "c45-2",
        "c45-11",
        "c45-13"
      ]
    },
    {
      "id": "join-07",
      "name": "끼워진 부품 분리·회수",
      "cluster": "join",
      "importance": 2,
      "description": "걸림과 접촉력을 감지해 필터·슬리브·모듈을 파손 없이 빼낸다.",
      "reason": "정비·재작업·공구 교체에서 활용되며 생산라인별 빈도가 다르다.",
      "aliases": [
        "Filter removal",
        "Contact-rich extraction",
        "Sleeve removal",
        "Battery module extraction",
        "Rack extraction"
      ],
      "cases": [
        "c30-1",
        "c45-14",
        "c30-3",
        "c42-2"
      ]
    },
    {
      "id": "join-08",
      "name": "문·뚜껑·플랩 열고 닫기",
      "cluster": "join",
      "importance": 2,
      "description": "회전축과 손잡이 궤적을 따라 문이나 덮개를 열고 닫힘을 확인한다.",
      "reason": "설비 투입·정비·포장에서 유용하며 자동문·고정 설비로 대체 가능하다.",
      "aliases": [
        "Hinged-door opening",
        "Hinged-lid closing",
        "Appliance door operation",
        "Dishwasher operation"
      ],
      "cases": [
        "c42-1",
        "c42-3",
        "c20-1",
        "c32-1",
        "c17-1"
      ]
    },
    {
      "id": "flex-01",
      "name": "유연 케이블·시트 위치 유지",
      "cluster": "flex",
      "importance": 3,
      "description": "늘어짐과 뒤틀림을 감지하면서 케이블이나 시트의 끝점·형상을 제어한다.",
      "reason": "하네스, 필름, 봉투를 조립 위치로 보내기 전 상태를 안정화한다.",
      "aliases": [
        "Flexible cable handling",
        "Flexible part handling",
        "Cable relocation",
        "Paper handling",
        "Filter-paper handling",
        "Funnel lining"
      ],
      "cases": [
        "c27-1",
        "c45-1",
        "c41-4",
        "c21-3",
        "c22-2",
        "c1-10"
      ]
    },
    {
      "id": "flex-02",
      "name": "박막 가장자리 파지·박리",
      "cluster": "flex",
      "importance": 2,
      "description": "필름 모서리를 들어 표면을 따라 일정한 장력으로 벗긴다.",
      "reason": "배터리·디스플레이·자동차 표면 처리에서 중요하며 적용 공정이 제한적이다.",
      "aliases": [
        "Thin-film peeling",
        "Surface-conformal peeling"
      ],
      "cases": [
        "c45-5",
        "c45-9"
      ]
    },
    {
      "id": "flex-03",
      "name": "포장 개봉·부품 꺼내기",
      "cluster": "flex",
      "importance": 2,
      "description": "봉투·상자·지퍼 등 포장 고정부를 풀고 내용물을 손상 없이 꺼낸다.",
      "reason": "혼류 자재 공급에서 유용하며 균일 포장에서는 전용 장비를 쓸 수 있다.",
      "aliases": [
        "Flexible part extraction",
        "Carton opening",
        "Zipper operation",
        "Beverage package opening"
      ],
      "cases": [
        "c45-6",
        "c45-15",
        "c34-3",
        "c20-6",
        "c31-1"
      ]
    },
    {
      "id": "flex-04",
      "name": "봉투·완충재 넣기",
      "cluster": "flex",
      "importance": 2,
      "description": "포장재나 완충재의 형태를 잡아 박스·봉투의 지정 영역에 넣는다.",
      "reason": "다품종 출고에서 효율을 높이며 일반 조립 셀과는 적용 범위가 다르다.",
      "aliases": [
        "Packaging handling",
        "Packaging placement",
        "Void-fill insertion",
        "Bag placement",
        "Deformable bag handling",
        "Polybags handling"
      ],
      "cases": [
        "c5-2",
        "c5-4",
        "c36-1",
        "c27-2",
        "c20-4",
        "c1-8"
      ]
    },
    {
      "id": "flex-05",
      "name": "시트 펼치기·정렬·접기",
      "cluster": "flex",
      "importance": 2,
      "description": "겹친 시트를 분리해 펼치고 모서리·접는 선을 맞춰 지정 형태를 만든다.",
      "reason": "섬유·필름·종이·연성 포장에 유용한 공정별 기술이다.",
      "aliases": [
        "Cloth singulation",
        "Cloth folding",
        "Cloth handling",
        "Flattening",
        "Folding",
        "Creasing",
        "Paper edge alignment",
        "Laundry handling",
        "Laundry folding",
        "Merchandise folding",
        "Towel folding",
        "Cross-embodiment towel folding"
      ],
      "cases": [
        "c10-1",
        "c27-3",
        "c10-2",
        "c12-2",
        "c11-2",
        "c16-1",
        "c2-10",
        "c10-3",
        "c13-6",
        "c34-3",
        "c29-3",
        "c20-5",
        "c32-1",
        "c11-4"
      ]
    },
    {
      "id": "flex-06",
      "name": "박스 접기·성형",
      "cluster": "flex",
      "importance": 2,
      "description": "상자 소재를 벌려 세우고 접힘 탭을 맞춰 형태를 고정한다.",
      "reason": "포장 준비에 유용하며 규격이 고정된 라인에서는 전용 성형기를 사용할 수 있다.",
      "aliases": [
        "Carton forming"
      ],
      "cases": [
        "c11-3"
      ]
    },
    {
      "id": "flex-07",
      "name": "변형 식품 파지·정렬",
      "cluster": "flex",
      "importance": 2,
      "description": "형상·경도가 제각각인 식품을 눌러 터뜨리지 않고 집거나 재배열한다.",
      "reason": "식품 제조에서 가치가 높으며 일반 제조 전반에 적용되는 정도는 낮다.",
      "aliases": [
        "Deformable food handling",
        "Food ingredient handling"
      ],
      "cases": [
        "c45-7",
        "c45-12",
        "c41-1"
      ]
    },
    {
      "id": "dual-01",
      "name": "한 팔 고정·다른 팔 조작",
      "cluster": "dual",
      "importance": 3,
      "description": "한 팔로 작업물이나 포장을 지지하면서 다른 팔로 삽입·분리·조립한다.",
      "reason": "움직이는 상대 부품에는 고정 기준을 확보해야 조작이 안정된다.",
      "aliases": [
        "Packaging stabilization",
        "Part stabilization",
        "Dual-hand stabilization",
        "Sheet stabilization",
        "Dual-arm assembly",
        "Coordinated cable assembly",
        "Dual-arm packaging coordination",
        "Dual-hand cable stabilization",
        "Bimanual fabric tensioning",
        "Dual-arm fabric alignment",
        "Dual-arm cloth handling",
        "Dual-arm coordination"
      ],
      "cases": [
        "c45-6",
        "c21-1",
        "c36-1",
        "c9-1",
        "c45-2",
        "c45-15",
        "c41-4",
        "c21-2",
        "c2-10",
        "c10-3",
        "c13-6",
        "c12-2",
        "c11-2",
        "c11-4",
        "c7-1",
        "c17-2"
      ]
    },
    {
      "id": "dual-02",
      "name": "양팔 동시 파지·하중 안정화",
      "cluster": "dual",
      "importance": 2,
      "description": "두 팔의 파지점과 속도를 맞춰 큰 작업물의 기울어짐·변형을 줄인다.",
      "reason": "토트·대형 부품에 유용하며 지그·운반 장비 대안이 있는 환경도 많다.",
      "aliases": [
        "Bimanual tote grasp",
        "Dual-arm tote grasp",
        "Dual-arm part grasp",
        "Dual-arm parcel handling",
        "Load stabilization"
      ],
      "cases": [
        "c14-1",
        "c14-2",
        "c19-1",
        "c13-2",
        "c4-1",
        "c8-2"
      ]
    },
    {
      "id": "dual-03",
      "name": "양팔 도구·용기 협응",
      "cluster": "dual",
      "importance": 2,
      "description": "두 팔로 도구와 대상 또는 공급·받는 용기의 상대 자세를 유지한다.",
      "reason": "공구·액체 취급에 유용하나 일반 공정에서는 고정 지그로도 구현된다.",
      "aliases": [
        "Dual-arm tool coordination",
        "Source and receiver stabilization",
        "Dual-hand food preparation"
      ],
      "cases": [
        "c41-1",
        "c41-2",
        "c28-4"
      ]
    },
    {
      "id": "flow-01",
      "name": "품종·목표 부품 식별",
      "cluster": "flow",
      "importance": 3,
      "description": "외형·지시 조건에 따라 작업 대상과 목표 SKU를 고른다.",
      "reason": "혼류 생산에서 오품 투입과 조립 오류를 줄인다.",
      "aliases": [
        "Part identification",
        "Part selection",
        "SKU discrimination",
        "Instruction-conditioned selection",
        "Single-item selection"
      ],
      "cases": [
        "c5-4",
        "c43-2",
        "c15-3",
        "c9-6",
        "c1-3",
        "c1-16",
        "c1-19"
      ]
    },
    {
      "id": "flow-02",
      "name": "규칙에 따라 분류",
      "cluster": "flow",
      "importance": 3,
      "description": "식별된 부품·품목을 분류 기준에 맞는 목적지로 나눈다.",
      "reason": "양품·불량, 혼류 자재와 재고 흐름을 분리하는 기본 동작이다.",
      "aliases": [
        "Fastener sorting",
        "SKU sorting",
        "Order sorting",
        "Multi-SKU order sorting",
        "Logistics sorting",
        "Color-conditioned sorting",
        "Waste sorting",
        "Laundry sorting",
        "Multi-object sorting"
      ],
      "cases": [
        "c5-4",
        "c29-1",
        "c30-1",
        "c37-1",
        "c2-4",
        "c34-3",
        "c41-6",
        "c20-5",
        "c32-1",
        "c21-5",
        "c28-3"
      ]
    },
    {
      "id": "flow-03",
      "name": "키트 구성·칸 배치",
      "cluster": "flow",
      "importance": 3,
      "description": "주문이나 BOM에 맞는 부품을 정해진 칸에 모아 완성한다.",
      "reason": "누락·오투입을 줄이고 조립라인에 필요한 묶음을 공급한다.",
      "aliases": [
        "Compartment kitting",
        "Item kitting",
        "Ordered kitting",
        "Order picking"
      ],
      "cases": [
        "c15-3",
        "c1-16",
        "c37-1",
        "c19-3",
        "c9-6"
      ]
    },
    {
      "id": "flow-04",
      "name": "순서에 맞춘 부품 공급",
      "cluster": "flow",
      "importance": 3,
      "description": "라인의 작업 순서에 맞춰 부품을 슬롯과 출고 순서에 배치한다.",
      "reason": "혼류 조립에서 잘못된 순서의 부품은 라인 정지로 이어질 수 있다.",
      "aliases": [
        "Parts sequencing"
      ],
      "cases": [
        "c13-2",
        "c18-1"
      ]
    },
    {
      "id": "flow-05",
      "name": "혼재 상자 적재·팔레타이징",
      "cluster": "flow",
      "importance": 3,
      "description": "크기·무게가 다른 상자를 안정적인 적재 패턴으로 팔레트에 쌓는다.",
      "reason": "대량 공정 간 이동과 출하에서 레이아웃·안정성·처리량을 좌우한다.",
      "aliases": [
        "Case palletizing",
        "Mixed-case palletizing",
        "Stable stacking"
      ],
      "cases": [
        "c5-5",
        "c19-2",
        "c32-3"
      ]
    },
    {
      "id": "flow-06",
      "name": "디팔레타이징·하역",
      "cluster": "flow",
      "importance": 3,
      "description": "적재 더미에서 접근 순서를 정해 상자·포대를 빼낸다.",
      "reason": "입고·라인 공급을 연속적으로 유지하고 정형 공급기의 제약을 줄인다.",
      "aliases": [
        "Case depalletizing",
        "Mixed-case depalletizing",
        "Bag depalletizing",
        "Trailer unloading"
      ],
      "cases": [
        "c18-3",
        "c5-1",
        "c5-2",
        "c5-3",
        "c19-2",
        "c38-2"
      ]
    },
    {
      "id": "flow-07",
      "name": "부품 포개기·끼워 쌓기",
      "cluster": "flow",
      "importance": 2,
      "description": "형상에 맞춰 부품을 포개거나 포장 효율을 위해 내부에 겹쳐 쌓는다.",
      "reason": "전용 소재·식품 또는 규격 부품의 적재에서 유용하다.",
      "aliases": [
        "Plate stacking",
        "Bowl nesting",
        "Cloth stacking",
        "Stack handling"
      ],
      "cases": [
        "c39-1",
        "c10-1",
        "c1-17"
      ]
    },
    {
      "id": "flow-08",
      "name": "트레일러 공간 적재",
      "cluster": "flow",
      "importance": 2,
      "description": "개별 소포를 차량 안에 놓아 밀도와 벽의 안정성을 유지한다.",
      "reason": "출하·택배 물류에 가치가 크며 제조 셀 자체의 필수 스킬은 아니다.",
      "aliases": [
        "Stable wall building",
        "Mixed-parcel packing"
      ],
      "cases": [
        "c19-1"
      ]
    },
    {
      "id": "tool-01",
      "name": "접촉력·촉각 피드백 제어",
      "cluster": "tool",
      "importance": 3,
      "description": "접촉·슬립을 감지하고 작업 중 힘과 강성을 목표 범위에 유지한다.",
      "reason": "끼움·박리·취성 부품 등에서 불량과 설비 충돌 위험을 줄인다.",
      "aliases": [
        "Force modulation",
        "Grip force modulation",
        "Force-controlled grasp",
        "Compliant contact",
        "Tactile feedback",
        "Tactile contact detection",
        "Visuotactile manipulation",
        "Controlled compression"
      ],
      "cases": [
        "c28-1",
        "c37-2",
        "c1-21",
        "c31-2",
        "c8-1",
        "c1-22",
        "c31-1",
        "c28-4"
      ]
    },
    {
      "id": "tool-02",
      "name": "표면 밀기·접촉 미끄럼",
      "cluster": "tool",
      "importance": 2,
      "description": "물체를 누르거나 밀면서 접촉을 잃지 않고 목표 위치로 이동시킨다.",
      "reason": "얇은 부품 분리나 밀집 공간의 자리 만들기에 유용하다.",
      "aliases": [
        "Force-limited push",
        "Surface-guided sliding"
      ],
      "cases": [
        "c23-2",
        "c1-20"
      ]
    },
    {
      "id": "tool-03",
      "name": "표면 추종·연삭·샌딩",
      "cluster": "tool",
      "importance": 2,
      "description": "불규칙한 형상을 따라 공구를 이동하면서 가공력을 제어한다.",
      "reason": "연마·디버링·표면 마감 라인에서 중요하며 공정 특화 기술이다.",
      "aliases": [
        "Contour following",
        "Surface following",
        "Force-controlled grinding",
        "Force-guided grinding",
        "Force-controlled scraping",
        "Surface sanding",
        "Debris removal"
      ],
      "cases": [
        "c34-1",
        "c34-2",
        "c38-1"
      ]
    },
    {
      "id": "tool-04",
      "name": "토치·정밀 공구 위치 제어",
      "cluster": "tool",
      "importance": 2,
      "description": "토치·인두 등 공구 끝의 위치·각도를 맞춰 목표 경로를 따른다.",
      "reason": "용접·납땜 작업에는 중요도가 높으며 적용 설비에 종속된다.",
      "aliases": [
        "Precision tool-tip positioning",
        "Welding tool positioning",
        "Weld-path following",
        "Tool grasp"
      ],
      "cases": [
        "c44-2",
        "c31-3",
        "c41-3"
      ]
    },
    {
      "id": "tool-05",
      "name": "버튼·기기 조작",
      "cluster": "tool",
      "importance": 2,
      "description": "버튼·레버 등 물리 조작부에 접근해 누르고 상태 변화를 확인한다.",
      "reason": "기존 장비 개조 없이 연동할 수 있지만 제어 인터페이스로 대체 가능한 경우가 많다.",
      "aliases": [
        "Button actuation",
        "Appliance operation",
        "Blender operation"
      ],
      "cases": [
        "c2-9",
        "c41-2",
        "c11-1",
        "c11-5",
        "c17-3"
      ]
    },
    {
      "id": "tool-06",
      "name": "브러시·표면 청소",
      "cluster": "tool",
      "importance": 2,
      "description": "접촉 공구를 움직여 작업대나 표면의 이물질을 제거한다.",
      "reason": "라인 정리와 제품 표면 청정 공정에 유용하다.",
      "aliases": [
        "Brush sweeping",
        "Dustpan coordination",
        "Surface cleaning"
      ],
      "cases": [
        "c12-3",
        "c20-3",
        "c2-5"
      ]
    },
    {
      "id": "dose-01",
      "name": "스쿱·주걱으로 재료 공급",
      "cluster": "dose",
      "importance": 2,
      "description": "고형·반고형 재료를 떠서 원하는 위치에 담는다.",
      "reason": "식품 제조와 분체 공급에 쓸 수 있으며 전용 공급기 대안이 많다.",
      "aliases": [
        "Scoop manipulation",
        "Soil handling",
        "Spatula manipulation",
        "Kitchen tool manipulation",
        "Fryer tool handling"
      ],
      "cases": [
        "c44-1",
        "c2-8",
        "c41-1",
        "c21-4",
        "c9-3",
        "c9-4"
      ]
    },
    {
      "id": "dose-02",
      "name": "액체 붓기·정량 분주",
      "cluster": "dose",
      "importance": 2,
      "description": "유량이나 중량을 제어해 목표량을 옮기고 넘치기 전에 멈춘다.",
      "reason": "식품·배합·화학 공정에 필요하나 일반 조립에는 제한적으로 쓰인다.",
      "aliases": [
        "Container tilt",
        "Controlled pour",
        "Liquid transfer",
        "Weight-conditioned pour",
        "Portion dispensing",
        "Batter dispensing",
        "Beverage dispensing",
        "Squeeze dispensing"
      ],
      "cases": [
        "c1-2",
        "c2-8",
        "c41-2",
        "c41-3",
        "c20-6",
        "c21-3",
        "c11-1",
        "c9-4",
        "c9-5",
        "c1-18"
      ]
    },
    {
      "id": "dose-03",
      "name": "미량 피펫 분주",
      "cluster": "dose",
      "importance": 2,
      "description": "피펫으로 설정한 소량의 액체를 흡입하고 목표 용기에 전달한다.",
      "reason": "시험·품질·정밀 배합에서 유용하나 범용 생산 라인에는 드물다.",
      "aliases": [
        "Pipette manipulation"
      ],
      "cases": [
        "c41-3"
      ]
    },
    {
      "id": "move-01",
      "name": "작업대 접근·정밀 도킹",
      "cluster": "move",
      "importance": 3,
      "description": "목표 설비나 인계 위치에 접근해 베이스 자세를 작업 오차 안에 맞춘다.",
      "reason": "이동형 로봇이 설비와 인계할 때 반복 오차를 줄인다.",
      "aliases": [
        "Base alignment",
        "Workstation approach",
        "Search and approach",
        "Mobile workstation switching"
      ],
      "cases": [
        "c28-1",
        "c10-4",
        "c16-2",
        "c10-3",
        "c42-1",
        "c13-5",
        "c7-2"
      ]
    },
    {
      "id": "move-02",
      "name": "토트·트레이 이송",
      "cluster": "move",
      "importance": 3,
      "description": "작업자가 정한 경로와 인계 위치로 운반하면서 하중을 유지한다.",
      "reason": "공정 사이 자재·재공품 공급에 자주 반복된다.",
      "aliases": [
        "Tote carry",
        "Tray transport",
        "Factory material transport",
        "Fetch and carry",
        "Table-to-dishwasher transport",
        "Washer-to-dryer transport",
        "Heavy-load carry"
      ],
      "cases": [
        "c14-1",
        "c30-1",
        "c14-2",
        "c14-3",
        "c39-1",
        "c10-5",
        "c32-1",
        "c17-1"
      ]
    },
    {
      "id": "move-03",
      "name": "AMR·컨베이어·카트 인계",
      "cluster": "move",
      "importance": 3,
      "description": "설비와 좌표·타이밍을 맞춰 물품을 넘기거나 받는다.",
      "reason": "라인 간 대기·적체·낙하를 줄이는 인터페이스다.",
      "aliases": [
        "AMR handoff",
        "Conveyor handoff",
        "Conveyor tote pickup",
        "Tote-to-cart handoff",
        "Order handoff"
      ],
      "cases": [
        "c14-1",
        "c18-3",
        "c5-3",
        "c29-1",
        "c30-1",
        "c1-9",
        "c23-3"
      ]
    },
    {
      "id": "move-04",
      "name": "카트 견인·밀기",
      "cluster": "move",
      "importance": 2,
      "description": "카트·대차를 파지해 움직이고 목표 구간까지 자세를 유지한다.",
      "reason": "공장에 기존 카트가 많을 때 유용하며 AMR 방식으로 대체 가능하다.",
      "aliases": [
        "Cart pulling"
      ],
      "cases": [
        "c13-2"
      ]
    },
    {
      "id": "move-05",
      "name": "가변 높이·전신 도달",
      "cluster": "move",
      "importance": 2,
      "description": "베이스와 몸통 자세를 바꿔 여러 높이·각도에서 작업 위치에 닿는다.",
      "reason": "시트·설비처럼 큰 대상을 여러 방향에서 다룰 수 있다.",
      "aliases": [
        "Body pose adjustment",
        "Body-height adjustment",
        "Reach while mobile",
        "Whole-body positioning",
        "Around-object repositioning"
      ],
      "cases": [
        "c18-1",
        "c7-2",
        "c16-2",
        "c13-4",
        "c13-7",
        "c8-2"
      ]
    },
    {
      "id": "move-06",
      "name": "동적 장애물 우회",
      "cluster": "move",
      "importance": 3,
      "description": "이동 중 사람·설비 이동을 감지하고 안전거리와 경로 제약을 유지한다.",
      "reason": "공유 통로를 사용하는 이동 셀에서 안전과 연속 운영의 조건이다.",
      "aliases": [
        "Dynamic obstacle navigation"
      ],
      "cases": [
        "c25-1"
      ]
    },
    {
      "id": "check-01",
      "name": "작업물·결과 판정",
      "cluster": "check",
      "importance": 3,
      "description": "부품의 존재·자세·조립 상태를 확인하고 완료 또는 예외를 판정한다.",
      "reason": "오조립·누락을 다음 공정으로 넘기지 않게 한다.",
      "aliases": [
        "Assembly quality verification",
        "Barcode face verification",
        "Stock verification",
        "Shelf-gap detection"
      ],
      "cases": [
        "c29-2",
        "c33-1",
        "c30-2",
        "c1-11"
      ]
    },
    {
      "id": "check-02",
      "name": "표면 형상·외관 결함 검사",
      "cluster": "check",
      "importance": 3,
      "description": "시각 또는 3D 데이터를 취득해 지정 표면의 형상과 결함을 판정한다.",
      "reason": "출하 품질과 반복 가공 확인에 폭넓게 쓰인다.",
      "aliases": [
        "3D surface scan",
        "Full-surface acquisition",
        "Surface defect detection"
      ],
      "cases": [
        "c38-1",
        "c5-6"
      ]
    },
    {
      "id": "check-03",
      "name": "설비 상태·이상 탐지",
      "cluster": "check",
      "importance": 2,
      "description": "전류·상태·음향·열화상 등 신호의 정상 범위 이탈을 탐지한다.",
      "reason": "설비 다운타임을 줄이는 데 유용하며 직접 조립·이송과는 별도 기능이다.",
      "aliases": [
        "Actuator health monitoring",
        "Setup anomaly detection",
        "Change-point alert",
        "Welding robot anomaly detection",
        "Battery state monitoring",
        "Acoustic capture",
        "Thermal hotspot detection",
        "Gauge reading"
      ],
      "cases": [
        "c3-1",
        "c35-1",
        "c35-3",
        "c3-2",
        "c30-3"
      ]
    },
    {
      "id": "check-04",
      "name": "순회 점검·현장 기록",
      "cluster": "check",
      "importance": 2,
      "description": "설정한 검사지점으로 이동하며 센서 데이터를 취득·기록한다.",
      "reason": "대형 시설·복잡한 플랜트에 유용하며 고정식 센서로 대응 가능한 곳도 많다.",
      "aliases": [
        "Autonomous survey route",
        "Repeatable inspection route",
        "Sensor capture",
        "Visual and thermal survey",
        "Multi-level inspection",
        "Multi-mission inspection",
        "As-built capture",
        "Progress documentation"
      ],
      "cases": [
        "c18-4",
        "c35-2",
        "c25-1",
        "c25-2",
        "c25-3"
      ]
    },
    {
      "id": "check-05",
      "name": "가려진 물체·이전 상태 추적",
      "cluster": "check",
      "importance": 2,
      "description": "물체가 잠시 가려져도 이전 위치와 이력을 유지해 다음 목표를 고른다.",
      "reason": "혼재 공간·이력 기반 처리에 유용하며 고정 공급 구조에서 필요가 줄어든다.",
      "aliases": [
        "Occluded-object tracking",
        "History-conditioned selection"
      ],
      "cases": [
        "c1-23"
      ]
    },
    {
      "id": "plan-01",
      "name": "충돌 제약 경로 생성",
      "cluster": "plan",
      "importance": 3,
      "description": "작업물·설비·다른 로봇과 간섭하지 않는 경로를 생성하고 검증한다.",
      "reason": "안전·사이클 타임·설비 손상을 동시에 좌우한다.",
      "aliases": [
        "Collision-aware path planning",
        "Perception-guided motion planning"
      ],
      "cases": [
        "c38-2",
        "c3-3"
      ]
    },
    {
      "id": "plan-02",
      "name": "용접·가공용 경로 생성",
      "cluster": "plan",
      "importance": 2,
      "description": "표면 형상이나 점군을 따라 공구의 가공 경로와 자세를 만든다.",
      "reason": "고혼류 형상에서 교시 시간을 줄이지만 표면 가공에 특화된다.",
      "aliases": [
        "Point-cloud toolpath generation",
        "Offline program generation"
      ],
      "cases": [
        "c38-1",
        "c3-3"
      ]
    },
    {
      "id": "plan-03",
      "name": "공정 순서·작업 배정",
      "cluster": "plan",
      "importance": 3,
      "description": "조건과 선후관계를 따라 하위 스킬을 호출하고 장비별로 일을 배분한다.",
      "reason": "복수 공정과 다중 로봇이 함께 동작할 때 처리 순서와 충돌을 관리한다.",
      "aliases": [
        "Subtask planning",
        "Skill sequencing",
        "Assembly sequencing",
        "Task allocation",
        "Mission scheduling",
        "Scheduled task dispatch",
        "Visual subgoal sequencing",
        "Transition synthesis"
      ],
      "cases": [
        "c3-3",
        "c6-1",
        "c25-3",
        "c22-1",
        "c21-2",
        "c12-4",
        "c16-1",
        "c11-5"
      ]
    },
    {
      "id": "plan-04",
      "name": "장면 변화에 맞춰 재계획",
      "cluster": "plan",
      "importance": 3,
      "description": "물체·설비 배치가 달라지면 현재 상태를 재인식하고 목표로 가는 경로를 바꾼다.",
      "reason": "예외 한 건 때문에 라인 전체가 멈추는 일을 줄인다.",
      "aliases": [
        "Scene-conditioned replanning",
        "Visually guided grasp and release"
      ],
      "cases": [
        "c21-5",
        "c6-1"
      ]
    },
    {
      "id": "plan-05",
      "name": "그립·조작 실패 재시도",
      "cluster": "plan",
      "importance": 3,
      "description": "실패를 감지하고 물체를 재정렬하거나 접근·파지 조건을 바꿔 재실행한다.",
      "reason": "장시간 자율 운전에서 작업자 호출과 누적 실패를 줄인다.",
      "aliases": [
        "Retry after state disturbance",
        "Cloth recovery",
        "Fabric correction"
      ],
      "cases": [
        "c12-1",
        "c42-3",
        "c10-2",
        "c13-7"
      ]
    },
    {
      "id": "plan-06",
      "name": "낙하 물체 복구",
      "cluster": "plan",
      "importance": 2,
      "description": "떨어진 물체를 탐색해 회수한 뒤 작업을 재개하거나 배출한다.",
      "reason": "공정 중단을 줄이지만 가드·배출 설비로 복구 정책을 단순화할 수 있다.",
      "aliases": [
        "Fallen-box recovery",
        "Fallen-object recovery"
      ],
      "cases": [
        "c18-3",
        "c42-3"
      ]
    },
    {
      "id": "plan-07",
      "name": "시범으로 새 작업 정의",
      "cluster": "plan",
      "importance": 2,
      "description": "짧은 시범의 대상·순서·목표를 파악해 로봇 실행으로 옮긴다.",
      "reason": "품종 변경·신규 공정의 설정 시간을 줄이며 반복 과제에서 필수인 것은 아니다.",
      "aliases": [
        "Demonstration-conditioned sequencing"
      ],
      "cases": [
        "c9-6"
      ]
    },
    {
      "id": "human-01",
      "name": "원격 예외 개입",
      "cluster": "human",
      "importance": 2,
      "description": "운영자가 개입해 대상 상태를 정리한 뒤 시스템에 다시 제어권을 넘긴다.",
      "reason": "희소 예외 처리에 유용하며 작업자 개입을 최소화하는 라인에서는 보조 기능이다.",
      "aliases": [
        "Teleoperated exception recovery"
      ],
      "cases": [
        "c33-2"
      ]
    },
    {
      "id": "human-02",
      "name": "공유 작업대의 간섭 회피",
      "cluster": "human",
      "importance": 3,
      "description": "사람과 로봇이 작업대를 공유할 때 상대 위치와 작업 순서에 맞춰 움직임을 조절한다.",
      "reason": "협업 셀에서 충돌 방지와 역할 분담에 필요하다.",
      "aliases": [
        "Shared-workspace coordination",
        "Human–robot coordination"
      ],
      "cases": [
        "c2-4",
        "c2-6",
        "c2-2",
        "c2-5"
      ]
    },
    {
      "id": "human-03",
      "name": "사람과 공동 파지·인계",
      "cluster": "human",
      "importance": 2,
      "description": "사람과 같은 물체를 함께 들거나, 상대가 잡은 것을 확인한 뒤 놓는다.",
      "reason": "중량·비정형 작업물 및 보조 조립에는 유용하고 자동 인계 설비 대안도 있다.",
      "aliases": [
        "Joint object manipulation"
      ],
      "cases": [
        "c2-2"
      ]
    },
    {
      "id": "human-04",
      "name": "제스처 지시 해석",
      "cluster": "human",
      "importance": 2,
      "description": "작업자가 가리킨 대상 또는 목적지를 식별해 해당 동작으로 연결한다.",
      "reason": "유연한 작업 지시에는 유용하며 HMI·프로그램 명령으로 대체 가능하다.",
      "aliases": [
        "Gesture-conditioned action"
      ],
      "cases": [
        "c2-3",
        "c2-7"
      ]
    },
    {
      "id": "show-01",
      "name": "공연 동작·안무 재현",
      "cluster": "show",
      "importance": 1,
      "description": "일련의 전신 동작을 리듬과 순서에 맞춰 재현한다.",
      "reason": "일반 제조에서 필요한 파지·조립·이송 능력은 다른 스킬로 평가한다.",
      "aliases": [],
      "cases": [
        "unitree-dance"
      ]
    },
    {
      "id": "show-02",
      "name": "퍼즐 상태 추론·수순 계산",
      "cluster": "show",
      "importance": 1,
      "description": "퍼즐 상태를 추정해 규칙에 맞는 조작 순서를 선정한다.",
      "reason": "손안 회전과 별개로, 큐브 규칙 자체의 직접 제조 활용은 드물다.",
      "aliases": [],
      "cases": [
        "c41-5"
      ]
    },
    {
      "id": "show-03",
      "name": "스포츠 랠리 제어",
      "cluster": "show",
      "importance": 1,
      "description": "랠리 대상의 움직임을 읽고 지정 시점에 맞춰 대응한다.",
      "reason": "제조의 이동체 추적과 동기 파지는 별도 스킬로 반영했으며 랠리 전용 제어는 쓰임이 적다.",
      "aliases": [
        "Timed tool contact"
      ],
      "cases": [
        "c1-24"
      ]
    },
    {
      "id": "show-04",
      "name": "방문객 응대·제품 안내",
      "cluster": "show",
      "importance": 1,
      "description": "방문객에게 인사하고 상황에 맞춰 지정 상품을 소개한다.",
      "reason": "전시장·리테일에는 유용하지만 제조 공정의 완성과 무관하다.",
      "aliases": [
        "Visitor greeting",
        "Contextual product presentation"
      ],
      "cases": [
        "c40-1"
      ]
    },
    {
      "id": "show-05",
      "name": "가정용 침구·양말 정돈",
      "cluster": "show",
      "importance": 1,
      "description": "침구를 정돈하거나 양말의 짝을 맞춰 늘여 말아 둔다.",
      "reason": "일반 제조에서 쓰이는 유연체 정렬·접기는 별도 스킬로 평가한다.",
      "aliases": [
        "Bedding spreading",
        "Sock pairing and rolling",
        "Sock stretching"
      ],
      "cases": [
        "c17-2",
        "c13-7"
      ]
    },
    {
      "id": "show-06",
      "name": "완성 음료 대면 서빙",
      "cluster": "show",
      "importance": 1,
      "description": "만든 음료를 고객에게 전달하거나 서빙 위치로 가져간다.",
      "reason": "일반 제조라인의 액체 충전·분주와 달리 외식 서비스에 집중된다.",
      "aliases": [
        "Drink serving"
      ],
      "cases": [
        "c2-9"
      ]
    }
  ],
  "cases": [
    {
      "id": "c1-1",
      "company": "RLWRLD · 리얼월드",
      "number": 1,
      "name": "RLDX ALLEX 컨베이어 피킹",
      "stage": "공개 데모",
      "field": "물류",
      "description": "움직이는 컨베이어에서 목표 물체를 잡아 옮긴다. 회사의 실기 평가에서 성공률 87.5%.",
      "sources": [
        [
          "RLDX-1 기술 보고",
          "https://www.rlwrld.ai/en/insight/blog/14"
        ]
      ]
    },
    {
      "id": "c1-2",
      "company": "RLWRLD · 리얼월드",
      "number": 2,
      "name": "RLDX ALLEX 냄비에서 컵으로 붓기",
      "stage": "공개 데모",
      "field": "호텔·외식",
      "description": "냄비를 들어 컵에 액체를 붓는다. 회사 실기 평가 70.8%.",
      "sources": [
        [
          "RLDX-1 기술 보고",
          "https://www.rlwrld.ai/en/insight/blog/14"
        ]
      ]
    },
    {
      "id": "c1-3",
      "company": "RLWRLD · 리얼월드",
      "number": 3,
      "name": "RLDX ALLEX 상자 속 목표 물체 선택",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "상자 내부의 물체 중 지시 대상에 해당하는 항목을 선택하는 실기 평가. 회사 공개 성공률 91.7%.",
      "sources": [
        [
          "RLDX-1 기술 보고",
          "https://www.rlwrld.ai/en/insight/blog/14"
        ]
      ]
    },
    {
      "id": "c1-4",
      "company": "RLWRLD · 리얼월드",
      "number": 4,
      "name": "CJ대한통운 물류 RFM",
      "stage": "도입 계획",
      "field": "물류",
      "description": "CJ 물류 현장 데이터로 RFM을 공동 개발하고 실제 사업 환경의 PoC를 추진. 피킹·분류·검수는 확대 대상.",
      "sources": [
        [
          "CJ대한통운 공동개발·PoC 발표",
          "https://cjlogistics.com/ko/newsroom/news/NR_00001393"
        ],
        [
          "현장 데이터 소개",
          "https://www.rlwrld.ai/ko/company"
        ]
      ]
    },
    {
      "id": "c1-5",
      "company": "RLWRLD · 리얼월드",
      "number": 5,
      "name": "DexBench DB-R1 진열 과일 집기",
      "stage": "시뮬레이션",
      "field": "리테일",
      "description": "과일 진열대에서 목표 과일을 찾아 집는 시뮬레이션 과제.",
      "sources": [
        [
          "DexBench 공식 발표",
          "https://www.rlwrld.ai/ko/news/117"
        ],
        [
          "DexBench 공식 15개 과제 카드",
          "https://huggingface.co/datasets/RLWRLD/DexBench-datasets/blob/main/multitask/README.md"
        ]
      ]
    },
    {
      "id": "c1-6",
      "company": "RLWRLD · 리얼월드",
      "number": 6,
      "name": "DexBench DB-R2 냉장고 음료 꺼내기",
      "stage": "시뮬레이션",
      "field": "리테일",
      "description": "냉장고의 목표 음료에 접근해 꺼내는 시뮬레이션 과제.",
      "sources": [
        [
          "DexBench 공식 발표",
          "https://www.rlwrld.ai/ko/news/117"
        ],
        [
          "DexBench 공식 15개 과제 카드",
          "https://huggingface.co/datasets/RLWRLD/DexBench-datasets/blob/main/multitask/README.md"
        ]
      ]
    },
    {
      "id": "c1-7",
      "company": "RLWRLD · 리얼월드",
      "number": 7,
      "name": "DexBench DB-R3 상품 상자 진열",
      "stage": "시뮬레이션",
      "field": "리테일",
      "description": "상자를 선반의 목표 슬롯에 맞춰 놓는다.",
      "sources": [
        [
          "DexBench 공식 발표",
          "https://www.rlwrld.ai/ko/news/117"
        ],
        [
          "DexBench 공식 15개 과제 카드",
          "https://huggingface.co/datasets/RLWRLD/DexBench-datasets/blob/main/multitask/README.md"
        ]
      ]
    },
    {
      "id": "c1-8",
      "company": "RLWRLD · 리얼월드",
      "number": 8,
      "name": "DexBench DB-L1 컨베이어 비닐 포장물 피킹",
      "stage": "시뮬레이션",
      "field": "물류",
      "description": "움직이는 컨베이어 위에서 변형 가능한 폴리백을 집는다.",
      "sources": [
        [
          "DexBench 공식 발표",
          "https://www.rlwrld.ai/ko/news/117"
        ],
        [
          "DexBench 공식 15개 과제 카드",
          "https://huggingface.co/datasets/RLWRLD/DexBench-datasets/blob/main/multitask/README.md"
        ]
      ]
    },
    {
      "id": "c1-9",
      "company": "RLWRLD · 리얼월드",
      "number": 9,
      "name": "DexBench DB-L2 컨베이어로 소포 올리기",
      "stage": "시뮬레이션",
      "field": "물류",
      "description": "소포를 들어 컨베이어 작업영역 위로 배치한다.",
      "sources": [
        [
          "DexBench 공식 발표",
          "https://www.rlwrld.ai/ko/news/117"
        ],
        [
          "DexBench 공식 15개 과제 카드",
          "https://huggingface.co/datasets/RLWRLD/DexBench-datasets/blob/main/multitask/README.md"
        ]
      ]
    },
    {
      "id": "c1-10",
      "company": "RLWRLD · 리얼월드",
      "number": 10,
      "name": "DexBench DB-L3 송장 포장",
      "stage": "시뮬레이션",
      "field": "물류",
      "description": "얇은 송장을 집어 포장 공정의 지정 위치에 넣는다.",
      "sources": [
        [
          "DexBench 공식 발표",
          "https://www.rlwrld.ai/ko/news/117"
        ],
        [
          "DexBench 공식 15개 과제 카드",
          "https://huggingface.co/datasets/RLWRLD/DexBench-datasets/blob/main/multitask/README.md"
        ]
      ]
    },
    {
      "id": "c1-11",
      "company": "RLWRLD · 리얼월드",
      "number": 11,
      "name": "DexBench DB-L4 바코드 위로 향한 소포 전달",
      "stage": "시뮬레이션",
      "field": "물류",
      "description": "소포를 재정렬해 바코드를 위로 향하게 한 뒤 전달한다.",
      "sources": [
        [
          "DexBench 공식 발표",
          "https://www.rlwrld.ai/ko/news/117"
        ],
        [
          "DexBench 공식 15개 과제 카드",
          "https://huggingface.co/datasets/RLWRLD/DexBench-datasets/blob/main/multitask/README.md"
        ]
      ]
    },
    {
      "id": "c1-12",
      "company": "RLWRLD · 리얼월드",
      "number": 12,
      "name": "DexBench DB-M1 세제 서랍 삽입",
      "stage": "시뮬레이션",
      "field": "제조·조립",
      "description": "세제 서랍의 방향을 맞춰 정해진 홈에 끼운다.",
      "sources": [
        [
          "DexBench 공식 발표",
          "https://www.rlwrld.ai/ko/news/117"
        ],
        [
          "DexBench 공식 15개 과제 카드",
          "https://huggingface.co/datasets/RLWRLD/DexBench-datasets/blob/main/multitask/README.md"
        ]
      ]
    },
    {
      "id": "c1-13",
      "company": "RLWRLD · 리얼월드",
      "number": 13,
      "name": "DexBench DB-M2 커넥터 삽입",
      "stage": "시뮬레이션",
      "field": "제조·조립",
      "description": "커넥터 자세를 맞추고 짝이 되는 부품에 끼운다.",
      "sources": [
        [
          "DexBench 공식 발표",
          "https://www.rlwrld.ai/ko/news/117"
        ],
        [
          "DexBench 공식 15개 과제 카드",
          "https://huggingface.co/datasets/RLWRLD/DexBench-datasets/blob/main/multitask/README.md"
        ]
      ]
    },
    {
      "id": "c1-14",
      "company": "RLWRLD · 리얼월드",
      "number": 14,
      "name": "DexBench DB-M3 전동 드라이버 볼트 체결",
      "stage": "시뮬레이션",
      "field": "제조·조립",
      "description": "전동 드라이버로 볼트를 정해진 위치에 체결한다.",
      "sources": [
        [
          "DexBench 공식 발표",
          "https://www.rlwrld.ai/ko/news/117"
        ],
        [
          "DexBench 공식 15개 과제 카드",
          "https://huggingface.co/datasets/RLWRLD/DexBench-datasets/blob/main/multitask/README.md"
        ]
      ]
    },
    {
      "id": "c1-15",
      "company": "RLWRLD · 리얼월드",
      "number": 15,
      "name": "DexBench DB-M4 레벨링 발 손 체결 시작",
      "stage": "시뮬레이션",
      "field": "제조·조립",
      "description": "조절발의 나사산을 맞춘 후 손으로 돌려 체결을 시작한다.",
      "sources": [
        [
          "DexBench 공식 발표",
          "https://www.rlwrld.ai/ko/news/117"
        ],
        [
          "DexBench 공식 15개 과제 카드",
          "https://huggingface.co/datasets/RLWRLD/DexBench-datasets/blob/main/multitask/README.md"
        ]
      ]
    },
    {
      "id": "c1-16",
      "company": "RLWRLD · 리얼월드",
      "number": 16,
      "name": "DexBench DB-M5 부품 키팅",
      "stage": "시뮬레이션",
      "field": "제조·조립",
      "description": "정해진 부품을 선택해 키트 상자에 넣는다.",
      "sources": [
        [
          "DexBench 공식 발표",
          "https://www.rlwrld.ai/ko/news/117"
        ],
        [
          "DexBench 공식 15개 과제 카드",
          "https://huggingface.co/datasets/RLWRLD/DexBench-datasets/blob/main/multitask/README.md"
        ]
      ]
    },
    {
      "id": "c1-17",
      "company": "RLWRLD · 리얼월드",
      "number": 17,
      "name": "DexBench DB-H1 접시·그릇 쌓기",
      "stage": "시뮬레이션",
      "field": "호텔·외식",
      "description": "접시나 그릇을 자세에 맞춰 포갠다.",
      "sources": [
        [
          "DexBench 공식 발표",
          "https://www.rlwrld.ai/ko/news/117"
        ],
        [
          "DexBench 공식 15개 과제 카드",
          "https://huggingface.co/datasets/RLWRLD/DexBench-datasets/blob/main/multitask/README.md"
        ]
      ]
    },
    {
      "id": "c1-18",
      "company": "RLWRLD · 리얼월드",
      "number": 18,
      "name": "DexBench DB-H2 들어 붓기",
      "stage": "시뮬레이션",
      "field": "호텔·외식",
      "description": "용기를 들어 기울여 액체를 수용 용기에 옮긴다.",
      "sources": [
        [
          "DexBench 공식 발표",
          "https://www.rlwrld.ai/ko/news/117"
        ],
        [
          "DexBench 공식 15개 과제 카드",
          "https://huggingface.co/datasets/RLWRLD/DexBench-datasets/blob/main/multitask/README.md"
        ]
      ]
    },
    {
      "id": "c1-19",
      "company": "RLWRLD · 리얼월드",
      "number": 19,
      "name": "DexBench DB-H3 식기 한 개 꺼내기",
      "stage": "시뮬레이션",
      "field": "호텔·외식",
      "description": "식기 중 요청된 한 개를 골라 꺼낸다.",
      "sources": [
        [
          "DexBench 공식 발표",
          "https://www.rlwrld.ai/ko/news/117"
        ],
        [
          "DexBench 공식 15개 과제 카드",
          "https://huggingface.co/datasets/RLWRLD/DexBench-datasets/blob/main/multitask/README.md"
        ]
      ]
    },
    {
      "id": "c1-20",
      "company": "RLWRLD · 리얼월드",
      "number": 20,
      "name": "RLDX ALLEX 카드 밀어 집기",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "테이블 위 카드를 미끄러뜨려 파지 가능한 상태로 만든 뒤 집는다. 회사 평가 97.2%.",
      "sources": [
        [
          "RLDX-1 기술 보고",
          "https://www.rlwrld.ai/en/insight/blog/14"
        ]
      ]
    },
    {
      "id": "c1-21",
      "company": "RLWRLD · 리얼월드",
      "number": 21,
      "name": "RLDX Franka 플러그 삽입",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "AnySkin과 관절 토크 센싱을 갖춘 단일 팔로 플러그 삽입을 평가.",
      "sources": [
        [
          "RLDX-1 기술 보고",
          "https://www.rlwrld.ai/en/insight/blog/14"
        ]
      ]
    },
    {
      "id": "c1-22",
      "company": "RLWRLD · 리얼월드",
      "number": 22,
      "name": "RLDX Franka 달걀 픽앤플레이스",
      "stage": "공개 데모",
      "field": "호텔·외식",
      "description": "민감한 물체인 달걀을 들어 지정 위치에 내려놓는 힘·촉각 평가.",
      "sources": [
        [
          "RLDX-1 기술 보고",
          "https://www.rlwrld.ai/en/insight/blog/14"
        ]
      ]
    },
    {
      "id": "c1-23",
      "company": "RLWRLD · 리얼월드",
      "number": 23,
      "name": "RLDX Franka 컵 교환·셸 게임",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "컵 교환과 가려진 대상 추적을 통해 시간에 따라 바뀐 물체 상태를 기억하는 과제를 평가.",
      "sources": [
        [
          "RLDX-1 기술 보고",
          "https://www.rlwrld.ai/en/insight/blog/14"
        ]
      ]
    },
    {
      "id": "c1-24",
      "company": "RLWRLD · 리얼월드",
      "number": 24,
      "name": "RLDX Franka 회전 추적·퐁",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "회전 대상을 추적하고 움직임 예측이 필요한 Pong 과제를 평가.",
      "sources": [
        [
          "RLDX-1 기술 보고",
          "https://www.rlwrld.ai/en/insight/blog/14"
        ]
      ]
    },
    {
      "id": "c2-1",
      "company": "Config Intelligence · 컨피그인텔리전스",
      "number": 1,
      "name": "삼성전자 Physical AI 데이터 협력",
      "stage": "데이터 수집",
      "field": "제조·조립",
      "description": "산업 현장에 필요한 로봇 학습용 데이터 확보에 협력. 고객 공정별 로봇 동작이나 운영 지표는 발표에서 확인되지 않음.",
      "sources": [
        [
          "삼성전자 C랩 협력",
          "https://news.samsung.com/kr/%EC%82%BC%EC%84%B1%EC%A0%84%EC%9E%90-c%EB%9E%A9-%EC%95%84%EC%9B%83%EC%82%AC%EC%9D%B4%EB%93%9C-9%EA%B8%B0-%EC%8A%A4%ED%83%80%ED%8A%B8%EC%97%85-%EB%AA%A8%EC%A7%91"
        ]
      ]
    },
    {
      "id": "c2-2",
      "company": "Config Intelligence · 컨피그인텔리전스",
      "number": 2,
      "name": "CFG-1 Table Service",
      "stage": "공개 데모",
      "field": "호텔·외식",
      "description": "사람과 함께 테이블 서비스를 수행하는 HABIT 협업 실기 과제. 회사 기준 20회 중 19회 성공.",
      "sources": [
        [
          "Config · HABIT",
          "https://config.inc/blog/260807_habit"
        ],
        [
          "HABIT 데이터셋",
          "https://huggingface.co/datasets/configinc/HABIT"
        ]
      ]
    },
    {
      "id": "c2-3",
      "company": "Config Intelligence · 컨피그인텔리전스",
      "number": 3,
      "name": "CFG-1 Food Storage",
      "stage": "공개 데모",
      "field": "가정",
      "description": "사람의 지시·제스처를 따라 보관 위치를 선택하고 식품을 옮긴다. 회사 평가 20회 평가에서 65%.",
      "sources": [
        [
          "Config · HABIT",
          "https://config.inc/blog/260807_habit"
        ],
        [
          "HABIT 데이터셋",
          "https://huggingface.co/datasets/configinc/HABIT"
        ]
      ]
    },
    {
      "id": "c2-4",
      "company": "Config Intelligence · 컨피그인텔리전스",
      "number": 4,
      "name": "CFG-1 Waste Sorting",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "사람이 옆에서 일하는 동안 작업공간을 공유하며 폐기물을 분류. 회사 평가 성공률 90%.",
      "sources": [
        [
          "Config · HABIT",
          "https://config.inc/blog/260807_habit"
        ],
        [
          "HABIT 데이터셋",
          "https://huggingface.co/datasets/configinc/HABIT"
        ]
      ]
    },
    {
      "id": "c2-5",
      "company": "Config Intelligence · 컨피그인텔리전스",
      "number": 5,
      "name": "CFG-1 Shelf Cleaning",
      "stage": "공개 데모",
      "field": "가정",
      "description": "사람과 작업물을 공유하며 선반을 청소하는 협업 실기 과제.",
      "sources": [
        [
          "Config · HABIT",
          "https://config.inc/blog/260807_habit"
        ],
        [
          "HABIT 데이터셋",
          "https://huggingface.co/datasets/configinc/HABIT"
        ]
      ]
    },
    {
      "id": "c2-6",
      "company": "Config Intelligence · 컨피그인텔리전스",
      "number": 6,
      "name": "CFG-1 Box Packaging",
      "stage": "공개 데모",
      "field": "물류",
      "description": "사람이 인접한 작업대에서 함께 일하는 조건으로 상자 포장을 수행. 회사 평가 성공률 75%.",
      "sources": [
        [
          "Config · HABIT",
          "https://config.inc/blog/260807_habit"
        ],
        [
          "HABIT 데이터셋",
          "https://huggingface.co/datasets/configinc/HABIT"
        ]
      ]
    },
    {
      "id": "c2-7",
      "company": "Config Intelligence · 컨피그인텔리전스",
      "number": 7,
      "name": "CFG-1 Donut Serving",
      "stage": "공개 데모",
      "field": "호텔·외식",
      "description": "사람의 제스처 지시를 해석해 지정된 도넛을 서빙. 회사 평가 20회 모두 성공.",
      "sources": [
        [
          "Config · HABIT",
          "https://config.inc/blog/260807_habit"
        ],
        [
          "HABIT 데이터셋",
          "https://huggingface.co/datasets/configinc/HABIT"
        ]
      ]
    },
    {
      "id": "c2-8",
      "company": "Config Intelligence · 컨피그인텔리전스",
      "number": 8,
      "name": "기술 프리뷰 팝콘 서빙",
      "stage": "공개 데모",
      "field": "호텔·외식",
      "description": "팝콘 서빙을 자동화하는 실기 정책. 회사는 온라인 데이터 개선 두 차례 후 76±7% 성공으로 보고.",
      "sources": [
        [
          "CFG-1 기술 프리뷰",
          "https://config.inc/blog/260219_tech_preview"
        ]
      ]
    },
    {
      "id": "c2-9",
      "company": "Config Intelligence · 컨피그인텔리전스",
      "number": 9,
      "name": "기술 프리뷰 커피 서빙",
      "stage": "공개 데모",
      "field": "호텔·외식",
      "description": "기술 프리뷰의 별도 커피 자동 서빙 실기 영상.",
      "sources": [
        [
          "CFG-1 기술 프리뷰",
          "https://config.inc/blog/260219_tech_preview"
        ]
      ]
    },
    {
      "id": "c2-10",
      "company": "Config Intelligence · 컨피그인텔리전스",
      "number": 10,
      "name": "기술 프리뷰 세탁물 접기",
      "stage": "공개 데모",
      "field": "가정",
      "description": "기술 프리뷰에서 양팔 로봇이 세탁물을 펼치고 접는 영상.",
      "sources": [
        [
          "CFG-1 기술 프리뷰",
          "https://config.inc/blog/260219_tech_preview"
        ]
      ]
    },
    {
      "id": "c3-1",
      "company": "MakinaRocks · 마키나락스",
      "number": 1,
      "name": "현대자동차 로봇 예지보전",
      "stage": "현장 운영",
      "field": "순찰·검사",
      "description": "아산에서 시작해 국내외 생산 거점으로 RPMS 확대. 구동부 진단, 셋업 이상 탐지, 상태 변동점 알림. 1,400대는 2026년 목표치.",
      "sources": [
        [
          "현대차 RPMS",
          "https://www.makinarocks.ai/news/makinarocks-hyundai-1400-robots-rpms/"
        ]
      ]
    },
    {
      "id": "c3-2",
      "company": "MakinaRocks · 마키나락스",
      "number": 2,
      "name": "HD한국조선해양 용접로봇 이상 탐지",
      "stage": "현장 실증",
      "field": "순찰·검사",
      "description": "조선 용접로봇에 AI 이상탐지를 시험 적용해 상태 변화를 조기 감지하는 사용 사례.",
      "sources": [
        [
          "HD한국조선해양 용접로봇 시험",
          "https://www.makinarocks.ai/news/makinarocks-hd-hyundai-heavy-industries-welding-robot-anomaly-detection/"
        ]
      ]
    },
    {
      "id": "c3-3",
      "company": "MakinaRocks · 마키나락스",
      "number": 3,
      "name": "자동차 차체 다중로봇 용접 OLP",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "스폿 용접점을 여러 로봇에 나누고 충돌·간섭을 피하는 프로그램을 생성. 회사 기술 사례 기준 프로그램 작성에 3일.",
      "sources": [
        [
          "다중 로봇 OLP",
          "https://www.makinarocks.ai/en/use-case/multiple-robot-test-motion-planning/"
        ]
      ]
    },
    {
      "id": "c4-1",
      "company": "Holiday Robotics · 홀리데이로보틱스",
      "number": 1,
      "name": "FRIDAY 토트 이송",
      "stage": "공개 데모",
      "field": "물류",
      "description": "시범 영상 한 건을 출발점으로 sim-to-real 학습. 양팔로 토트를 들어 다른 작업 위치에 내려놓는다. 회사 공개 조건에서 4시간 이상 성공률 100%.",
      "sources": [
        [
          "FRIDAY Tote Transfer 영상",
          "https://www.youtube.com/watch?v=8tQ2YIdTYO8"
        ]
      ]
    },
    {
      "id": "c4-2",
      "company": "Holiday Robotics · 홀리데이로보틱스",
      "number": 2,
      "name": "FRIDAY NextRound 라이브 시연",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "산업은행 행사 무대에서 FRIDAY 라이브 시연. 회사 게시물에서 세부 조작과 반복 수치는 특정되지 않음.",
      "sources": [
        [
          "Holiday Robotics 회사 공식 게시물",
          "https://www.linkedin.com/company/holiday-robotics/"
        ]
      ]
    },
    {
      "id": "c4-3",
      "company": "Holiday Robotics · 홀리데이로보틱스",
      "number": 3,
      "name": "FRIDAY 연구기관 공급",
      "stage": "도입 계획",
      "field": "범용 조작",
      "description": "연구용 FRIDAY 사전 문의를 받고 있으며 첫 출하는 2027년 상반기 예정. 개별 고객 공정은 공개되지 않음.",
      "sources": [
        [
          "FRIDAY 제품·연구용 출시",
          "https://holiday-robotics.com/"
        ]
      ]
    },
    {
      "id": "c5-1",
      "company": "CMES Robotics · 씨메스",
      "number": 1,
      "name": "쿠팡 랜덤 박스 하역",
      "stage": "현장 운영",
      "field": "물류",
      "description": "크기와 자세가 섞인 입고 박스를 팔레트에서 개별 인식·흡착해 하역 위치로 옮긴다.",
      "sources": [
        [
          "쿠팡 디팔레타이징",
          "https://www.cmesrobotics.ai/resources/story_view?board_id=9"
        ],
        [
          "포대 디팔레타이징",
          "https://blog.cmesrobotics.ai/bagdepal"
        ]
      ]
    },
    {
      "id": "c5-2",
      "company": "CMES Robotics · 씨메스",
      "number": 2,
      "name": "쿠팡 랜덤 포대 하역",
      "stage": "현장 운영",
      "field": "물류",
      "description": "자세와 형상이 달라지는 포대를 팔레트에서 잡아 이송하며 찢김과 찔림을 줄인다.",
      "sources": [
        [
          "포대 디팔레타이징",
          "https://blog.cmesrobotics.ai/bagdepal"
        ]
      ]
    },
    {
      "id": "c5-3",
      "company": "CMES Robotics · 씨메스",
      "number": 3,
      "name": "현대무벡스 냉동센터 박스 하역",
      "stage": "현장 운영",
      "field": "물류",
      "description": "혼재 박스 팔레트를 내려 입고 흐름으로 공급. 냉동 물류센터에 10대 구축.",
      "sources": [
        [
          "현대무벡스 냉동센터",
          "https://blog.cmesrobotics.ai/hyundaimovex-depal-casestudy"
        ]
      ]
    },
    {
      "id": "c5-4",
      "company": "CMES Robotics · 씨메스",
      "number": 4,
      "name": "쿠팡·올리브영 피스피킹",
      "stage": "현장 운영",
      "field": "물류",
      "description": "뒤섞인 SKU에서 주문 물품을 찾아 피킹 포인트를 고르고 분류·배깅한다.",
      "sources": [
        [
          "AW 2026 및 피스피킹 고객",
          "https://blog.cmesrobotics.ai/aw2026-cmes-solution"
        ]
      ]
    },
    {
      "id": "c5-5",
      "company": "CMES Robotics · 씨메스",
      "number": 5,
      "name": "고객사 랜덤 팔레타이징",
      "stage": "현장 운영",
      "field": "물류",
      "description": "크기가 서로 다른 박스의 적재 위치를 결정하고 팔레트에 쌓는다. 동일 제품을 AW 2026에서도 시연.",
      "sources": [
        [
          "AW 2026 및 피스피킹 고객",
          "https://blog.cmesrobotics.ai/aw2026-cmes-solution"
        ],
        [
          "랜덤 팔레타이징 발표",
          "https://www.cmesrobotics.ai/about/news_view?board_id=40"
        ]
      ]
    },
    {
      "id": "c5-6",
      "company": "CMES Robotics · 씨메스",
      "number": 6,
      "name": "원통 360도 외관 검사",
      "stage": "공개 데모",
      "field": "순찰·검사",
      "description": "서파인더 X50으로 원통형 부품 표면의 360도 3D 정보를 취득해 결함을 검사.",
      "sources": [
        [
          "AW 2025 원통 표면 검사",
          "https://www.cmesrobotics.ai/about/news_view?board_id=17"
        ]
      ]
    },
    {
      "id": "c6-1",
      "company": "Tommoro Robotics · 투모로 로보틱스",
      "number": 1,
      "name": "HABILIS Brain 0 작업 순서 조정",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "현재 관측을 바탕으로 하위 작업을 계획하고 장면이 바뀌면 작업 순서와 행동을 업데이트하는 연구 시연.",
      "sources": [
        [
          "HABILIS Agent",
          "https://tommoro.ai/habilis/agent/"
        ]
      ]
    },
    {
      "id": "c6-2",
      "company": "Tommoro Robotics · 투모로 로보틱스",
      "number": 2,
      "name": "HABILIS 동작 시범 입력",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "사람의 동작 시범을 작업 입력으로 삼아 로봇에 학습시키는 흐름을 소개.",
      "sources": [
        [
          "HABILIS Agent",
          "https://tommoro.ai/habilis/agent/"
        ]
      ]
    },
    {
      "id": "c6-3",
      "company": "Tommoro Robotics · 투모로 로보틱스",
      "number": 3,
      "name": "파스토 신규 물류센터 휴머노이드",
      "stage": "도입 계획",
      "field": "물류",
      "description": "파스토 통합관제에 로봇을 연동하는 약 10대 규모 PoC 계획. 정밀 피킹·패킹·이동이 목표 공정.",
      "sources": [
        [
          "파스토 공동사업화 MOU",
          "https://tommoro.ai/news/tommoro-robotics-and-fassto-sign-mou-for-joint-commercialization-of-ai-humanoid-robots-in-logistics"
        ]
      ]
    },
    {
      "id": "c6-4",
      "company": "Tommoro Robotics · 투모로 로보틱스",
      "number": 4,
      "name": "레인보우로보틱스 산업 로봇 공동개발",
      "stage": "파트너십",
      "field": "제조·조립",
      "description": "로봇 파운데이션 모델과 로봇 하드웨어를 결합해 산업용 로봇을 개발·상용화하는 협력.",
      "sources": [
        [
          "Tommoro 공식 사이트",
          "https://tommoro.ai/en"
        ]
      ]
    },
    {
      "id": "c7-1",
      "company": "Rainbow Robotics · 레인보우로보틱스",
      "number": 1,
      "name": "RB-Y1 양팔 픽앤플레이스",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "이동형 양팔 로봇으로 작업물의 자세를 파악해 집어 옮기는 회사 시연.",
      "sources": [
        [
          "RB-Y1 제품",
          "https://www.rainbow-robotics.com/en/products/rb-y1"
        ],
        [
          "RB-Y1 공식 픽앤플레이스 영상",
          "https://kr.linkedin.com/posts/rainbow-robotics_%EC%9D%B4%EB%8F%99%ED%98%95-%EC%96%91%ED%8C%94%EB%A1%9C%EB%B4%87-rb-y1-%ED%94%BD%EC%95%A4%ED%94%8C%EB%A0%88%EC%9D%B4%EC%8A%A4-rb-y1-pickplace-activity-7188162247452495873-hUxs"
        ]
      ]
    },
    {
      "id": "c7-2",
      "company": "Rainbow Robotics · 레인보우로보틱스",
      "number": 2,
      "name": "RB-Y1 이동·리치 통합",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "이동 베이스와 가변 몸통으로 작업 위치와 높이를 맞추고 양팔로 물체에 접근하는 플랫폼 시연.",
      "sources": [
        [
          "RB-Y1 제품",
          "https://www.rainbow-robotics.com/en/products/rb-y1"
        ],
        [
          "RB-Y1 공식 소개 영상",
          "https://www.youtube.com/watch?v=JAlZ3QpPgIU"
        ]
      ]
    },
    {
      "id": "c8-1",
      "company": "WIRobotics · 위로보틱스",
      "number": 1,
      "name": "ALLEX 정밀·부드러운 접촉",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "팔과 다관절 손이 결합된 ALLEX의 정밀 조작과 외력에 반응하는 접촉 능력을 소개.",
      "sources": [
        [
          "ALLEX 공식 제품 소개",
          "https://corp.wirobotics.com/en/product/allex"
        ]
      ]
    },
    {
      "id": "c8-2",
      "company": "WIRobotics · 위로보틱스",
      "number": 2,
      "name": "ALLEX 힘이 필요한 작업의 양팔 협응",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "ALLEX 제품 자료가 제시한 힘을 쓰는 동작과 작업 자세 제어. 공개 소개 기준.",
      "sources": [
        [
          "ALLEX 공식 제품 소개",
          "https://corp.wirobotics.com/en/product/allex"
        ]
      ]
    },
    {
      "id": "c9-1",
      "company": "Skild AI",
      "number": 1,
      "name": "NVIDIA·Foxconn Blackwell 조립",
      "stage": "현장 실증",
      "field": "제조·조립",
      "description": "양팔 조작기에 Skild Brain을 적용해 Blackwell 시스템을 정밀 조립하는 파트너 배포. 개별 조립 스텝과 현장 수율은 미공개.",
      "sources": [
        [
          "Skild AI · 현장 배포",
          "https://www.skild.ai/blogs/skild-crosses-100m-arr"
        ]
      ]
    },
    {
      "id": "c9-2",
      "company": "Skild AI",
      "number": 2,
      "name": "Sumitomo Wiring Systems 하네스",
      "stage": "도입 계획",
      "field": "제조·조립",
      "description": "기존에 자동화하기 어려웠던 와이어 하네스 제조 공정에 S1을 적용하는 작업. 구체 공정과 운영 데이터는 미공개.",
      "sources": [
        [
          "Skild AI · 현장 배포",
          "https://www.skild.ai/blogs/skild-crosses-100m-arr"
        ]
      ]
    },
    {
      "id": "c9-3",
      "company": "Skild AI",
      "number": 3,
      "name": "S1 화분 분갈이",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "한 건의 작업 동영상을 프롬프트로 받아 화분에 식물을 옮겨 심는 다단계 실기 시연.",
      "sources": [
        [
          "Skild AI · S1",
          "https://www.skild.ai/blogs/s1"
        ],
        [
          "NVIDIA · S1 공개 데모",
          "https://blogs.nvidia.com/blog/skild-ai-s1-physical-ai/"
        ]
      ]
    },
    {
      "id": "c9-4",
      "company": "Skild AI",
      "number": 4,
      "name": "S1 팬케이크 만들기",
      "stage": "공개 데모",
      "field": "호텔·외식",
      "description": "동영상 시범을 따라 반죽을 다루고 조리 도구로 팬케이크를 조리하는 시연.",
      "sources": [
        [
          "Skild AI · S1",
          "https://www.skild.ai/blogs/s1"
        ],
        [
          "NVIDIA · S1 공개 데모",
          "https://blogs.nvidia.com/blog/skild-ai-s1-physical-ai/"
        ]
      ]
    },
    {
      "id": "c9-5",
      "company": "Skild AI",
      "number": 5,
      "name": "S1 핸드드립 커피",
      "stage": "공개 데모",
      "field": "호텔·외식",
      "description": "필터와 컵 등 작업물을 준비하고 물을 부어 커피를 추출하는 영상 조건부 실행.",
      "sources": [
        [
          "Skild AI · S1",
          "https://www.skild.ai/blogs/s1"
        ],
        [
          "NVIDIA · S1 공개 데모",
          "https://blogs.nvidia.com/blog/skild-ai-s1-physical-ai/"
        ]
      ]
    },
    {
      "id": "c9-6",
      "company": "Skild AI",
      "number": 6,
      "name": "S1 키트 조립",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "사람이 조립하는 시범 한 건에서 순서를 추론하고 여러 부품을 키트에 조립한다.",
      "sources": [
        [
          "Skild AI · S1",
          "https://www.skild.ai/blogs/s1"
        ],
        [
          "NVIDIA · S1 공개 데모",
          "https://blogs.nvidia.com/blog/skild-ai-s1-physical-ai/"
        ]
      ]
    },
    {
      "id": "c10-1",
      "company": "Dyna Robotics",
      "number": 1,
      "name": "Din Tai Fung 냅킨 접기",
      "stage": "현장 운영",
      "field": "호텔·외식",
      "description": "레스토랑 고객 현장에서 냅킨을 펼쳐 접고 쌓는다. 회사가 보고한 Dyna-2 기준 시간당 95장, 그중 93%가 품질 기준 충족.",
      "sources": [
        [
          "Din Tai Fung 확대 운영",
          "https://www.dyna.co/research/scaling-customer-deployments"
        ]
      ]
    },
    {
      "id": "c10-2",
      "company": "Dyna Robotics",
      "number": 2,
      "name": "Dyna-1 냅킨 연속 실행",
      "stage": "공개 데모",
      "field": "호텔·외식",
      "description": "회사 시험 24시간에 850장 이상, 접기 성공률 99.4%. 원재료 보충과 접힌 더미 회수는 사람이 담당.",
      "sources": [
        [
          "Dyna-1 · 연속 작업",
          "https://www.dyna.co/research/dyna-1"
        ],
        [
          "Dyna-2.1 · 호텔 세탁실",
          "https://www.dyna.co/dyna-2.1"
        ]
      ]
    },
    {
      "id": "c10-3",
      "company": "Dyna Robotics",
      "number": 3,
      "name": "Taku 호텔 세탁실",
      "stage": "공개 데모",
      "field": "호텔·외식",
      "description": "이동형 Dyna-2.1이 호텔 세탁실에서 양팔로 세탁물을 처리. 회사가 1시간 무편집 실행을 공개.",
      "sources": [
        [
          "Dyna-2.1 · 호텔 세탁실",
          "https://www.dyna.co/dyna-2.1"
        ]
      ]
    },
    {
      "id": "c10-4",
      "company": "Dyna Robotics",
      "number": 4,
      "name": "Taku 서버 서비스",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "Dyna-2.1 기술 글에 공개된 서버 서비스 작업 영상. 제한된 랙 작업공간에서 장비에 접근하는 시연.",
      "sources": [
        [
          "Dyna-2.1 · 호텔 세탁실",
          "https://www.dyna.co/dyna-2.1"
        ]
      ]
    },
    {
      "id": "c10-5",
      "company": "Dyna Robotics",
      "number": 5,
      "name": "Taku 음료 가져오기",
      "stage": "공개 데모",
      "field": "가정",
      "description": "Dyna-2.1 이동형 로봇이 음료를 찾아 집어 가져오는 시연.",
      "sources": [
        [
          "Dyna-2.1 · 호텔 세탁실",
          "https://www.dyna.co/dyna-2.1"
        ]
      ]
    },
    {
      "id": "c11-1",
      "company": "Physical Intelligence (π)",
      "number": 1,
      "name": "π*0.6 에스프레소",
      "stage": "공개 데모",
      "field": "호텔·외식",
      "description": "포터필터 파지·삽입, 음료 추출 작업을 연결해 하루 동안 수행한 실기 영상.",
      "sources": [
        [
          "π*0.6 · RECAP",
          "https://www.pi.website/blog/pistar06"
        ]
      ]
    },
    {
      "id": "c11-2",
      "company": "Physical Intelligence (π)",
      "number": 2,
      "name": "π*0.6 다품종 세탁물 접기",
      "stage": "공개 데모",
      "field": "가정",
      "description": "새 가정 환경에서 처음 보는 세탁물 50개를 접는 장시간 시연.",
      "sources": [
        [
          "π*0.6 · RECAP",
          "https://www.pi.website/blog/pistar06"
        ]
      ]
    },
    {
      "id": "c11-3",
      "company": "Physical Intelligence (π)",
      "number": 3,
      "name": "π*0.6 초콜릿 포장 상자",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "실제 초콜릿 공장 포장에 쓰이는 상자 59개를 조립·라벨링한 회사 실기 평가. 공개 자료가 제품 포장 용도를 확인하며 생산라인 운영까지는 명시하지 않음.",
      "sources": [
        [
          "π*0.6 · RECAP",
          "https://www.pi.website/blog/pistar06"
        ]
      ]
    },
    {
      "id": "c11-4",
      "company": "Physical Intelligence (π)",
      "number": 4,
      "name": "π0.7 UR5e 세탁물 접기",
      "stage": "공개 데모",
      "field": "가정",
      "description": "해당 양팔 UR5e의 세탁물 접기 학습 데이터 없이 다른 플랫폼의 경험을 전이해 접기 평가.",
      "sources": [
        [
          "π0.7 · Steerable VLA",
          "https://www.pi.website/blog/pi07"
        ],
        [
          "π0.7 기술 보고",
          "https://www.pi.website/download/pi07.pdf"
        ]
      ]
    },
    {
      "id": "c11-5",
      "company": "Physical Intelligence (π)",
      "number": 5,
      "name": "π0.7 새로운 주방기기 조작",
      "stage": "공개 데모",
      "field": "가정",
      "description": "새 조리기기에서 언어 및 시각적 하위목표를 사용해 물체·기기 조작 순서를 구성하는 연구 데모.",
      "sources": [
        [
          "π0.7 · Steerable VLA",
          "https://www.pi.website/blog/pi07"
        ],
        [
          "π0.7 기술 보고",
          "https://www.pi.website/download/pi07.pdf"
        ]
      ]
    },
    {
      "id": "c12-1",
      "company": "Generalist AI",
      "number": 1,
      "name": "GEN-1 반복 조작·복구",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "테이블 위 여러 조작 과업을 수백 회 반복한 연구 데모. 물체 상태가 바뀌면 자세와 경로를 바꿔 작업을 재개.",
      "sources": [
        [
          "GEN-1 발표",
          "https://generalistai.com/blog/gen-1"
        ],
        [
          "Ten Tasks · GEN-1 공식 영상",
          "https://www.youtube.com/watch?v=HSDFGDVojs4"
        ]
      ]
    },
    {
      "id": "c12-2",
      "company": "Generalist AI",
      "number": 2,
      "name": "GEN-1.5 종이 접고 접은 선 누르기",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "짧은 시범으로 종이 모서리를 맞추고 접은 뒤 접힌 선을 누른다.",
      "sources": [
        [
          "GEN-1.5 발표",
          "https://generalistai.com/blog/gen-1.5"
        ]
      ]
    },
    {
      "id": "c12-3",
      "company": "Generalist AI",
      "number": 3,
      "name": "GEN-1.5 브러시·쓰레받기",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "학습 시범에서 사용하지 않은 브러시와 쓰레받기를 이용해 목표를 달성하는 도구 전이 사례.",
      "sources": [
        [
          "GEN-1.5 발표",
          "https://generalistai.com/blog/gen-1.5"
        ]
      ]
    },
    {
      "id": "c12-4",
      "company": "Generalist AI",
      "number": 4,
      "name": "GEN-1.5 별도 시범 이어 실행",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "서로 독립적으로 녹화된 두 시범을 프롬프트에 넣어 작업 사이의 전이 동작까지 연속으로 수행.",
      "sources": [
        [
          "GEN-1.5 발표",
          "https://generalistai.com/blog/gen-1.5"
        ]
      ]
    },
    {
      "id": "c13-1",
      "company": "Figure AI",
      "number": 1,
      "name": "BMW Spartanburg 차체용 판금 공급",
      "stage": "현장 운영",
      "field": "제조·조립",
      "description": "Figure 02가 2025년 BMW 생산라인에 투입되어 판금 부품을 작업 위치에 로딩. Figure는 약 3만 대 차량 조립에 기여했다고 발표.",
      "sources": [
        [
          "Figure 03 at BMW",
          "https://www.figure.ai/news/f-03-at-bmw"
        ],
        [
          "Figure 02 이력",
          "https://www.figure.ai/news/f-02-decommission"
        ]
      ]
    },
    {
      "id": "c13-2",
      "company": "Figure AI",
      "number": 2,
      "name": "BMW Spartanburg Hall 52 부품 시퀀싱",
      "stage": "현장 실증",
      "field": "제조·조립",
      "description": "Figure 03가 자세가 흐트러져 도착한 부품을 양손으로 들어 슬롯 순서대로 꽂고 대형 카트를 당긴다.",
      "sources": [
        [
          "Figure 03 at BMW",
          "https://www.figure.ai/news/f-03-at-bmw"
        ]
      ]
    },
    {
      "id": "c13-3",
      "company": "Figure AI",
      "number": 3,
      "name": "Helix 02 물류 장시간 실행",
      "stage": "공개 데모",
      "field": "물류",
      "description": "Helix 02의 물류 과제 자율 연속 실행 영상. 출처에서 약 200시간 테스트로 소개.",
      "sources": [
        [
          "Helix 2.5 · 30가구",
          "https://www.figure.ai/news/helix-2-5-zero-shot-30-home-generalization"
        ]
      ]
    },
    {
      "id": "c13-4",
      "company": "Figure AI",
      "number": 4,
      "name": "Helix 02 식기세척기 비우기",
      "stage": "공개 데모",
      "field": "가정",
      "description": "식기세척기에서 식기를 꺼내 옮기는 전신 조작 시연.",
      "sources": [
        [
          "Helix 2.5 · 30가구",
          "https://www.figure.ai/news/helix-2-5-zero-shot-30-home-generalization"
        ]
      ]
    },
    {
      "id": "c13-5",
      "company": "Figure AI",
      "number": 5,
      "name": "Helix 2.5 거실 장난감 정리",
      "stage": "공개 데모",
      "field": "가정",
      "description": "미학습 평가 가정에서 흩어진 장난감 13–15개를 찾아 바구니에 담는다.",
      "sources": [
        [
          "Helix 2.5 · 30가구",
          "https://www.figure.ai/news/helix-2-5-zero-shot-30-home-generalization"
        ]
      ]
    },
    {
      "id": "c13-6",
      "company": "Figure AI",
      "number": 6,
      "name": "Helix 2.5 수건 접기",
      "stage": "공개 데모",
      "field": "가정",
      "description": "미학습 평가 가정의 기존 작업대를 사용해 수건을 접고 바구니에 넣는다.",
      "sources": [
        [
          "Helix 2.5 · 30가구",
          "https://www.figure.ai/news/helix-2-5-zero-shot-30-home-generalization"
        ]
      ]
    },
    {
      "id": "c13-7",
      "company": "Figure AI",
      "number": 7,
      "name": "Helix 2.5 침대 정리",
      "stage": "공개 데모",
      "field": "가정",
      "description": "침대 양쪽으로 이동하며 침구를 펼치고 접힘을 수정한다.",
      "sources": [
        [
          "Helix 2.5 · 30가구",
          "https://www.figure.ai/news/helix-2-5-zero-shot-30-home-generalization"
        ]
      ]
    },
    {
      "id": "c14-1",
      "company": "Agility Robotics",
      "number": 1,
      "name": "GXO Spanx 물류센터 토트 이송",
      "stage": "현장 운영",
      "field": "물류",
      "description": "AMR 등에서 토트를 들어 컨베이어로 옮긴다. 회사는 기존 운영에서 토트 10만 건 이상 처리했다고 발표.",
      "sources": [
        [
          "Digit · GXO 토트 10만 건",
          "https://www.agilityrobotics.com/content/digit-moves-over-100k-totes"
        ],
        [
          "GXO 운영 확대",
          "https://www.agilityrobotics.com/content/gxo-and-agility-robotics-expand-partnership-to-accelerate-deployment-of-humanoids-in-u-s-operations"
        ]
      ]
    },
    {
      "id": "c14-2",
      "company": "Agility Robotics",
      "number": 2,
      "name": "Schaeffler 제조거점 토트 핸들링",
      "stage": "현장 운영",
      "field": "제조·조립",
      "description": "제조 거점의 자재 토트를 들어 작업공간 사이에서 운반·인계한다. 공개 수치는 운영 정확도 약 98%, 토트 약 2.5만 건.",
      "sources": [
        [
          "Agility · S-1/A",
          "https://investors.agilityrobotics.com/static-files/5c9ad22c-5e78-4760-946b-1f0bc0273a17"
        ]
      ]
    },
    {
      "id": "c14-3",
      "company": "Agility Robotics",
      "number": 3,
      "name": "Toyota Motor Manufacturing Canada 자재 이송",
      "stage": "현장 운영",
      "field": "제조·조립",
      "description": "자동차 생산 거점의 공정 내 자재 운반에 Digit를 투입. 세부 그립과 지그 사양은 미공개.",
      "sources": [
        [
          "Agility · S-1/A",
          "https://investors.agilityrobotics.com/static-files/5c9ad22c-5e78-4760-946b-1f0bc0273a17"
        ]
      ]
    },
    {
      "id": "c14-4",
      "company": "Agility Robotics",
      "number": 4,
      "name": "Mercado Libre 물류센터 반복 이송",
      "stage": "현장 운영",
      "field": "물류",
      "description": "활성 물류 운영에 Digit v4를 도입. 공시에서 구체 SKU와 동작 시퀀스는 특정되지 않음.",
      "sources": [
        [
          "Agility · S-1/A",
          "https://investors.agilityrobotics.com/static-files/5c9ad22c-5e78-4760-946b-1f0bc0273a17"
        ]
      ]
    },
    {
      "id": "c15-1",
      "company": "Apptronik",
      "number": 1,
      "name": "Mercedes-Benz 조립라인 키트 공급",
      "stage": "도입 계획",
      "field": "제조·조립",
      "description": "부품 키트를 조립라인으로 배송하고 공정 후반에 키팅 토트를 운반하는 파일럿 계획을 발표.",
      "sources": [
        [
          "Mercedes-Benz 파일럿",
          "https://apptronik.com/news-collection/apptronik-and-mercedes-benz-enter-commercial-agreement"
        ]
      ]
    },
    {
      "id": "c15-2",
      "company": "Apptronik",
      "number": 2,
      "name": "Jabil 제조 공정 도입",
      "stage": "도입 계획",
      "field": "제조·조립",
      "description": "제조 공정의 분류·조립 등 반복 업무에 Apollo를 시험 도입하는 전략 협업. 공개 발표는 계획 범위까지 확인.",
      "sources": [
        [
          "Jabil 파일럿",
          "https://apptronik.com/news-collection/apptronik-and-jabil-collaborate-to-scale-production"
        ]
      ]
    },
    {
      "id": "c15-3",
      "company": "Apptronik",
      "number": 3,
      "name": "Apollo 차량 부품 키팅",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "여러 적재 빈에서 해당 부품을 집어 칸막이가 있는 토트의 맞는 칸에 채운다.",
      "sources": [
        [
          "Apollo 키팅 솔루션",
          "https://apptronik.com/solutions/kitting"
        ]
      ]
    },
    {
      "id": "c16-1",
      "company": "1X Technologies",
      "number": 1,
      "name": "NEO 가사 작업 지시",
      "stage": "공개 데모",
      "field": "가정",
      "description": "제품 데모에서 세탁물 접기 등 가사 지시를 받고 일정에 등록하는 기능을 공개. 초기 고객 기능은 작업별 자율 범위가 다를 수 있음.",
      "sources": [
        [
          "NEO 제품",
          "https://www.1x.tech/neo"
        ],
        [
          "NEO 홈로봇 발표",
          "https://www.1x.tech/discover/neo-home-robot"
        ]
      ]
    },
    {
      "id": "c16-2",
      "company": "1X Technologies",
      "number": 2,
      "name": "Redwood 가정 내 이동 조작",
      "stage": "공개 데모",
      "field": "가정",
      "description": "가정 내 목표 물체로 이동하고 파지에 유리한 몸 자세로 조정해 조작하는 Redwood 시연.",
      "sources": [
        [
          "Redwood·1X AI",
          "https://www.1x.tech/ai"
        ],
        [
          "1X·NVIDIA 홈 연구",
          "https://www.1x.tech/discover/1X-NVIDIA-Research-Collaboration"
        ]
      ]
    },
    {
      "id": "c16-3",
      "company": "1X Technologies",
      "number": 3,
      "name": "NEO Expert Mode 현장 원격 지원",
      "stage": "도입 계획",
      "field": "가정",
      "description": "사용자가 동의한 작업에 원격 전문가가 정해진 시간에 로봇을 안내하는 출시 기능.",
      "sources": [
        [
          "NEO 제품",
          "https://www.1x.tech/neo"
        ],
        [
          "NEO 홈로봇 발표",
          "https://www.1x.tech/discover/neo-home-robot"
        ]
      ]
    },
    {
      "id": "c17-1",
      "company": "Sunday Robotics",
      "number": 1,
      "name": "Memo 식탁에서 식기세척기까지",
      "stage": "공개 데모",
      "field": "가정",
      "description": "접시와 유리잔을 수거하고, 음식물을 버리고, 식기세척기 랙에 식기를 넣은 뒤 작동한다.",
      "sources": [
        [
          "Memo 데모",
          "https://www.sunday.ai/"
        ],
        [
          "ACT-1 기술 글",
          "https://www.sunday.ai/blog/no-robot-data"
        ]
      ]
    },
    {
      "id": "c17-2",
      "company": "Sunday Robotics",
      "number": 2,
      "name": "Memo 양말 개기",
      "stage": "공개 데모",
      "field": "가정",
      "description": "양말을 집고 짝을 맞춰 늘리거나 말아서 한 쌍으로 정리한다. 공식 영상은 연속 여섯 쌍.",
      "sources": [
        [
          "Memo 데모",
          "https://www.sunday.ai/"
        ],
        [
          "ACT-1 기술 글",
          "https://www.sunday.ai/blog/no-robot-data"
        ]
      ]
    },
    {
      "id": "c17-3",
      "company": "Sunday Robotics",
      "number": 3,
      "name": "Memo 에스프레소",
      "stage": "공개 데모",
      "field": "호텔·외식",
      "description": "포터필터를 기계에 맞춰 삽입하고 돌려 잠근 뒤 버튼을 눌러 추출한다.",
      "sources": [
        [
          "Memo 데모",
          "https://www.sunday.ai/"
        ],
        [
          "ACT-1 기술 글",
          "https://www.sunday.ai/blog/no-robot-data"
        ]
      ]
    },
    {
      "id": "c17-4",
      "company": "Sunday Robotics",
      "number": 4,
      "name": "Memo 신발 정렬",
      "stage": "공개 데모",
      "field": "가정",
      "description": "신발을 들어 지정 위치에 방향을 맞춰 놓는다. Memo 초기 단일 팔 사례.",
      "sources": [
        [
          "Memo 데모",
          "https://www.sunday.ai/"
        ]
      ]
    },
    {
      "id": "c18-1",
      "company": "Boston Dynamics",
      "number": 1,
      "name": "Atlas 자동차 부품 시퀀싱",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "자동차 부품을 정해진 슬롯에 순서대로 배치하는 제조 응용 시연. 현대차 적용을 위한 개발 과제.",
      "sources": [
        [
          "Atlas 제품·산업 과제",
          "https://bostondynamics.com/products/atlas/"
        ],
        [
          "Atlas 훈련·동작 시연",
          "https://bostondynamics.com/blog/training-a-humanoid-robot-for-hard-work"
        ],
        [
          "Hyundai Metaplant 응용센터",
          "https://bostondynamics.com/news/boston-dynamics-opens-robotics-metaplant-application-center-to-train-humanoid-robots-for-manufacturing-tasks"
        ]
      ]
    },
    {
      "id": "c18-2",
      "company": "Boston Dynamics",
      "number": 2,
      "name": "Atlas Hyundai Metaplant 응용센터",
      "stage": "도입 계획",
      "field": "제조·조립",
      "description": "제조 작업을 훈련·검증하는 미국 조지아 거점. 공장 라인 배포 시점은 프로그램 계획으로 관리.",
      "sources": [
        [
          "Hyundai Metaplant 응용센터",
          "https://bostondynamics.com/news/boston-dynamics-opens-robotics-metaplant-application-center-to-train-humanoid-robots-for-manufacturing-tasks"
        ]
      ]
    },
    {
      "id": "c18-3",
      "company": "Boston Dynamics",
      "number": 3,
      "name": "Stretch DHL 트레일러 하역",
      "stage": "현장 운영",
      "field": "물류",
      "description": "트럭 또는 컨테이너에서 박스를 흡착해 뒤쪽 컨베이어로 넘기며, 떨어진 박스도 재탐지해 집는다.",
      "sources": [
        [
          "Atlas 훈련·동작 시연",
          "https://bostondynamics.com/blog/training-a-humanoid-robot-for-hard-work"
        ],
        [
          "Stretch at DHL",
          "https://bostondynamics.com/case-studies/stretch-at-dhl/"
        ]
      ]
    },
    {
      "id": "c18-4",
      "company": "Boston Dynamics",
      "number": 4,
      "name": "Spot 반복 시설 검사",
      "stage": "현장 운영",
      "field": "순찰·검사",
      "description": "현장 경로를 반복 주행하며 같은 지점·시점에서 설비 측정값을 수집해 이상 징후를 확인한다.",
      "sources": [
        [
          "Atlas 훈련·동작 시연",
          "https://bostondynamics.com/blog/training-a-humanoid-robot-for-hard-work"
        ]
      ]
    },
    {
      "id": "c19-1",
      "company": "Dexterity AI",
      "number": 1,
      "name": "FedEx Hagerstown 트레일러 적재",
      "stage": "현장 운영",
      "field": "물류",
      "description": "다양한 형상의 소포를 받아 트레일러 내부에 공간·안정성을 고려한 벽처럼 쌓는다. 이전 파일럿 이후 규모 확대.",
      "sources": [
        [
          "FedEx Hagerstown 확대 도입",
          "https://newsroom.fedex.com/newsroom/global-english/fedex-and-dexterity-expand-physical-ai-deployment-for-autonomous-trailer-loading-at-hagerstown-hub"
        ],
        [
          "FedEx 현장 사례",
          "https://dexterity.ai/blog/case-studies/fedex"
        ]
      ]
    },
    {
      "id": "c19-2",
      "company": "Dexterity AI",
      "number": 2,
      "name": "Mech 박스 팔레타이징·디팔레타이징",
      "stage": "공개 데모",
      "field": "물류",
      "description": "양팔과 넓은 작업 반경을 사용해 혼재 박스를 팔레트에 올리거나 개별 하역하는 제품 응용.",
      "sources": [
        [
          "Mech 제품",
          "https://dexterity.ai/mech/"
        ],
        [
          "Mech 응용",
          "https://dexterity.ai/blog/meet-the-mech/"
        ]
      ]
    },
    {
      "id": "c19-3",
      "company": "Dexterity AI",
      "number": 3,
      "name": "Mech 낮은 랙 주문 피킹",
      "stage": "공개 데모",
      "field": "물류",
      "description": "낮은 선반을 작업 위치로 삼아 주문 대상 물품을 집어 옮기는 응용으로 소개.",
      "sources": [
        [
          "Mech 응용",
          "https://dexterity.ai/blog/meet-the-mech/"
        ]
      ]
    },
    {
      "id": "c20-1",
      "company": "Google DeepMind · Gemini Robotics",
      "number": 1,
      "name": "2.5 공구함 뚜껑 닫기",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "검은 공구함의 뚜껑을 밀어 닫는 과제. 회사 평가에서 2.5 성공률 93%.",
      "sources": [
        [
          "Gemini Robotics 2.5",
          "https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/"
        ]
      ]
    },
    {
      "id": "c20-2",
      "company": "Google DeepMind · Gemini Robotics",
      "number": 2,
      "name": "2.5 컵 걸이에서 머그 내리기",
      "stage": "공개 데모",
      "field": "가정",
      "description": "걸린 머그를 후크에서 빼 테이블에 놓는다. 회사의 2.5 과제 성공률 75%.",
      "sources": [
        [
          "Gemini Robotics 2.5",
          "https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/"
        ]
      ]
    },
    {
      "id": "c20-3",
      "company": "Google DeepMind · Gemini Robotics",
      "number": 3,
      "name": "2.5 빗자루와 쓰레받기",
      "stage": "공개 데모",
      "field": "가정",
      "description": "브러시로 쓰레기를 쓰레받기 안으로 쓸어 모은다. 회사의 2.5 과제 성공률 52%.",
      "sources": [
        [
          "Gemini Robotics 2.5",
          "https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/"
        ]
      ]
    },
    {
      "id": "c20-4",
      "company": "Google DeepMind · Gemini Robotics",
      "number": 4,
      "name": "2.5 밥솥 포장",
      "stage": "공개 데모",
      "field": "가정",
      "description": "밥솥을 포장하는 회사 과제. 2.5 평가 성공률 40%.",
      "sources": [
        [
          "Gemini Robotics 2.5",
          "https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/"
        ]
      ]
    },
    {
      "id": "c20-5",
      "company": "Google DeepMind · Gemini Robotics",
      "number": 5,
      "name": "1.5 빨래 색상 분류",
      "stage": "공개 데모",
      "field": "가정",
      "description": "옷의 색을 판단해 지정된 위치 또는 분류 더미로 이동한다.",
      "sources": [
        [
          "Gemini Robotics 1.5",
          "https://deepmind.google/blog/gemini-robotics-15-brings-ai-agents-into-the-physical-world/"
        ]
      ]
    },
    {
      "id": "c20-6",
      "company": "Google DeepMind · Gemini Robotics",
      "number": 6,
      "name": "On-Device 지퍼·드레싱 붓기",
      "stage": "공개 데모",
      "field": "가정",
      "description": "온디바이스 VLA의 별도 조작 평가에서 도시락 가방 지퍼 조작과 샐러드 드레싱 붓기를 시험.",
      "sources": [
        [
          "Gemini Robotics On-Device",
          "https://deepmind.google/blog/gemini-robotics-on-device-brings-ai-to-local-robotic-devices/"
        ]
      ]
    },
    {
      "id": "c21-1",
      "company": "NVIDIA · Isaac GR00T",
      "number": 1,
      "name": "GB300 메모리 모듈 삽입",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "22-DoF 양손으로 메모리 모듈을 정렬해 소켓에 안착. 회사 실기 평가 성공률 85%.",
      "sources": [
        [
          "GR00T 2 논문·데모",
          "https://research.nvidia.com/labs/gear/gr00t-2/"
        ]
      ]
    },
    {
      "id": "c21-2",
      "company": "NVIDIA · Isaac GR00T",
      "number": 2,
      "name": "YAM 장난감 덤프트럭 조립",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "휴대형 UMI 그리퍼 시범에서 YAM으로 전이해 최대 4분짜리 조립 과제를 수행. 공개 조건 성공률 60%.",
      "sources": [
        [
          "GR00T 2 논문·데모",
          "https://research.nvidia.com/labs/gear/gr00t-2/"
        ]
      ]
    },
    {
      "id": "c21-3",
      "company": "NVIDIA · Isaac GR00T",
      "number": 3,
      "name": "실험실 깔때기 필터 준비",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "사람 시범만 사용한 조건에서 양손 로봇이 필터지를 깔때기에 놓고 세척병으로 적신다. 공개 성공률 65%.",
      "sources": [
        [
          "GR00T 2 논문·데모",
          "https://research.nvidia.com/labs/gear/gr00t-2/"
        ]
      ]
    },
    {
      "id": "c21-4",
      "company": "NVIDIA · Isaac GR00T",
      "number": 4,
      "name": "DexUMI 아침 식사 준비",
      "stage": "공개 데모",
      "field": "호텔·외식",
      "description": "웨어러블 손 시범에서 이식해 바나나 요거트를 준비하고 그래놀라를 떠 담는 실기 사례.",
      "sources": [
        [
          "GR00T 2 논문·데모",
          "https://research.nvidia.com/labs/gear/gr00t-2/"
        ]
      ]
    },
    {
      "id": "c21-5",
      "company": "NVIDIA · Isaac GR00T",
      "number": 5,
      "name": "YAM 시각 지시 쓰레기 분류",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "추론 모델이 그립과 릴리스 위치를 영상에 표시해 여러 물품을 분류. 공개 결과 20회 중 17회 완료.",
      "sources": [
        [
          "GR00T 2 논문·데모",
          "https://research.nvidia.com/labs/gear/gr00t-2/"
        ]
      ]
    },
    {
      "id": "c22-1",
      "company": "Intrinsic",
      "number": 1,
      "name": "FANUC 전자 부품 조립 셀",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "Automate에서 FANUC 로봇과 IntrinsicOS 기반 워크셀로 전자 부품 조립 과제를 시연.",
      "sources": [
        [
          "제조용 Physical AI 워크셀",
          "https://www.intrinsic.ai/blog/posts/unlocking-the-value-of-physical-ai-for-manufacturing"
        ],
        [
          "Intrinsic Capabilities",
          "https://www.intrinsic.ai/capabilities"
        ]
      ]
    },
    {
      "id": "c22-2",
      "company": "Intrinsic",
      "number": 2,
      "name": "유연 케이블 조작·삽입 챌린지",
      "stage": "시뮬레이션",
      "field": "제조·조립",
      "description": "센서·시각 기반 정책으로 유연 케이블을 정렬·삽입하는 평가 과제. 대회 규칙의 평가 범위에 해당.",
      "sources": [
        [
          "AI for Industry Challenge",
          "https://www.intrinsic.ai/ai-for-industry-challenge/rules"
        ]
      ]
    },
    {
      "id": "c23-1",
      "company": "Amazon Robotics",
      "number": 1,
      "name": "Vulcan Pick 저장 포드 피킹",
      "stage": "현장 운영",
      "field": "물류",
      "description": "카메라와 흡착 그리퍼를 사용해 높은 곳과 낮은 곳의 포드 칸에서 물품을 꺼낸다.",
      "sources": [
        [
          "Vulcan 공식 공개",
          "https://www.aboutamazon.com/news/operations/amazon-vulcan-robot-pick-stow-touch"
        ],
        [
          "Amazon 풀필먼트 로봇",
          "https://www.aboutamazon.com/news/operations/amazon-robotics-robots-fulfillment-center"
        ]
      ]
    },
    {
      "id": "c23-2",
      "company": "Amazon Robotics",
      "number": 2,
      "name": "Vulcan Stow 포드에 물품 넣기",
      "stage": "현장 운영",
      "field": "물류",
      "description": "접촉을 감지하며 좁은 포드 칸 안의 기존 물품을 부드럽게 밀어 자리를 만들고 새 물품을 넣는다.",
      "sources": [
        [
          "Vulcan 공식 공개",
          "https://www.aboutamazon.com/news/operations/amazon-vulcan-robot-pick-stow-touch"
        ],
        [
          "Amazon 풀필먼트 로봇",
          "https://www.aboutamazon.com/news/operations/amazon-robotics-robots-fulfillment-center"
        ]
      ]
    },
    {
      "id": "c23-3",
      "company": "Amazon Robotics",
      "number": 3,
      "name": "STARK 컨베이어 토트 핸드오프",
      "stage": "도입 계획",
      "field": "물류",
      "description": "컨베이어에서 가득 찬 토트를 잡아 카트에 배치하는 시스템. 공식 발표는 유럽 사이트 확대 계획.",
      "sources": [
        [
          "STARK 및 유럽 투자",
          "https://www.aboutamazon.com/news/operations/amazon-europe-robotics-delivery-investment"
        ]
      ]
    },
    {
      "id": "c24-1",
      "company": "Tesla · Optimus",
      "number": 1,
      "name": "Optimus 배터리 셀 핸들링",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "Tesla가 자율 배터리 셀 핸들링으로 공개한 자체 시연. 해당 자료에 공정 처리량과 운영 기간은 미공개.",
      "sources": [
        [
          "Optimus · Tesla Q2 2024 IR",
          "https://ir.tesla.com/_flysystem/s3/sec/000162828024032603/tsla-20240723-gen.pdf#page=21"
        ]
      ]
    },
    {
      "id": "c24-2",
      "company": "Tesla · Optimus",
      "number": 2,
      "name": "Optimus 양산 준비",
      "stage": "도입 계획",
      "field": "제조·조립",
      "description": "2026년 상반기 공시에서 자체 제품의 대규모 생산 준비·투자 진행을 명시. 개별 공정 배치 성과는 그 공시에서 구체화되지 않음.",
      "sources": [
        [
          "Optimus · Tesla Q2 2026 공시",
          "https://ir.tesla.com/_flysystem/s3/sec/000162828026049270/tsla-20260630-gen.pdf#page=29"
        ]
      ]
    },
    {
      "id": "c25-1",
      "company": "FieldAI",
      "number": 1,
      "name": "Spot 건설 현장 자율 순회",
      "stage": "현장 실증",
      "field": "순찰·검사",
      "description": "초기 지도와 사람이 설정한 경로 없이 작업 중인 건설 현장을 탐색하면서 검사·매핑·진척 기록을 수행한 사례.",
      "sources": [
        [
          "FieldAI·Boston Dynamics 시공 현장",
          "https://www.fieldai.com/news/how-fieldai-and-boston-dynamics-made-robot-autonomy-practical-on-construction-sites"
        ]
      ]
    },
    {
      "id": "c25-2",
      "company": "FieldAI",
      "number": 2,
      "name": "DPR 데이터센터 시공 진척 기록",
      "stage": "현장 실증",
      "field": "순찰·검사",
      "description": "DPR 데이터센터 시공 현장에서 로봇이 작업 구역을 순회하고 진척 기록 자료를 수집했다.",
      "sources": [
        [
          "FieldAI 사례 목록",
          "https://www.fieldai.com/news"
        ]
      ]
    },
    {
      "id": "c25-3",
      "company": "FieldAI",
      "number": 3,
      "name": "Big-D Construction 현장 검사 확대",
      "stage": "현장 실증",
      "field": "순찰·검사",
      "description": "Big-D 현장 순회 플랫폼으로 점검과 시공 기록 등을 한 번의 순회에 통합한 적용. 조작·운반의 별도 운영 지표는 미공개.",
      "sources": [
        [
          "Big-D Construction 확대",
          "https://www.fieldai.com/news/bringing-general-purpose-robots-to-every-construction-site-inside-big-d-constructions-expansion-with-fieldai"
        ]
      ]
    },
    {
      "id": "c26-1",
      "company": "Mind Robotics",
      "number": 1,
      "name": "Rivian 조립라인 데이터 수집",
      "stage": "데이터 수집",
      "field": "제조·조립",
      "description": "Rivian의 가동 중인 차량 생산라인에서 실제 제조 데이터를 수집하고 로봇용 모델을 훈련하는 파트너십.",
      "sources": [
        [
          "Mind Robotics 공식 사이트",
          "https://www.mindrobotics.com/"
        ]
      ]
    },
    {
      "id": "c27-1",
      "company": "Sanctuary AI",
      "number": 1,
      "name": "자동차 와이어 하네스 플러그 삽입",
      "stage": "현장 실증",
      "field": "제조·조립",
      "description": "자동차 공급사 과제에서 플러그를 소켓에 정렬하고 체결한다. 회사가 라인 속도 기준의 과제 결과를 공개.",
      "sources": [
        [
          "Sanctuary 기술 이정표",
          "https://sanctuary.ai/milestones/"
        ],
        [
          "와이어 플러그 과제",
          "https://sanctuary.ai/solutions/physical-ai/"
        ]
      ]
    },
    {
      "id": "c27-2",
      "company": "Sanctuary AI",
      "number": 2,
      "name": "Mark’s 매장 상품 피킹·포장",
      "stage": "현장 실증",
      "field": "리테일",
      "description": "Langley 매장 1주 실증의 일부. 판매 상품을 집고 포장한다. 총 110건은 해당 파일럿 전 과제 합계.",
      "sources": [
        [
          "Mark’s 현장 파일럿",
          "https://sanctuary.ai/news/sanctuary-ai-deploys-first-humanoid-general-purpose-robot-commercially/"
        ]
      ]
    },
    {
      "id": "c27-3",
      "company": "Sanctuary AI",
      "number": 3,
      "name": "Mark’s 태깅·라벨·접기",
      "stage": "현장 실증",
      "field": "리테일",
      "description": "매장 작업 중 상품 태깅과 라벨 부착, 접기 작업을 시험했다. 작업별 자율 비율은 발표에 없음.",
      "sources": [
        [
          "Mark’s 현장 파일럿",
          "https://sanctuary.ai/news/sanctuary-ai-deploys-first-humanoid-general-purpose-robot-commercially/"
        ]
      ]
    },
    {
      "id": "c28-1",
      "company": "AGIBOT · 智元机器人",
      "number": 1,
      "name": "Huatian Technology 반도체 웨이퍼 핸들링",
      "stage": "현장 실증",
      "field": "제조·조립",
      "description": "반도체 패키징·테스트 환경에서 정밀 자세 보정, 현장 이동, 힘 제어 파지, 지정 위치 배치를 연결한 워크플로.",
      "sources": [
        [
          "Genie Studio Huatian 사례",
          "https://agibot.com/news/newsroom/agibot-launches-genie-studio-agent-to-en-59"
        ]
      ]
    },
    {
      "id": "c28-2",
      "company": "AGIBOT · 智元机器人",
      "number": 2,
      "name": "Genie Studio 2.0 실제 프로젝트 검증",
      "stage": "현장 실증",
      "field": "범용 조작",
      "description": "회사 RL 학습 프레임워크의 실제 프로젝트 검증. 회사 기준 관련 과제 성공률 99%, 자료에 해당 과제 상세와 분모는 제한적.",
      "sources": [
        [
          "Genie Studio 2.0 프로젝트",
          "https://agibot.com/news/newsroom/post-130"
        ]
      ]
    },
    {
      "id": "c28-3",
      "company": "AGIBOT · 智元机器人",
      "number": 3,
      "name": "Genie Sim 물류 분류",
      "stage": "시뮬레이션",
      "field": "물류",
      "description": "ICRA 챌린지에서 물류 분류 과제를 Genie Sim 환경으로 제공. 산업·슈퍼마켓·식음료·가정도 포함.",
      "sources": [
        [
          "AGIBOT World ICRA Challenge",
          "https://www.agibot.com/news/newsroom/agibot-world-challenge-at-icra-2026-now-45"
        ]
      ]
    },
    {
      "id": "c28-4",
      "company": "AGIBOT · 智元机器人",
      "number": 4,
      "name": "AgiBot World 양팔 도구·시촉각 작업",
      "stage": "데이터 수집",
      "field": "범용 조작",
      "description": "실제 로봇 조작 궤적 공개. 논문은 5개 환경, 217개 작업과 양팔 도구 사용·시촉각 사례를 소개.",
      "sources": [
        [
          "AgiBot World · Colosseo",
          "https://agibot-world.com/blog/agibot_go1.pdf"
        ]
      ]
    },
    {
      "id": "c29-1",
      "company": "Galbot · 银河通用",
      "number": 1,
      "name": "베이징 Haidian 약국 주문 피킹",
      "stage": "현장 운영",
      "field": "리테일",
      "description": "주문 약품 SKU를 선반에서 찾아 집고 분류·포장해 수령 지점에 전달. 처방 검토와 복약 안내는 약사 업무.",
      "sources": [
        [
          "Haidian 정부 · 인증 약국 배치",
          "https://en.bjhd.gov.cn/investinginhaidian/latesttrends/202603/t20260319_4809015.shtml"
        ]
      ]
    },
    {
      "id": "c29-2",
      "company": "Galbot · 银河通用",
      "number": 2,
      "name": "Haidian 약국 재고·재보충",
      "stage": "현장 운영",
      "field": "리테일",
      "description": "약국 운영에서 재고 확인과 재보충을 지원. 구청 자료에 주문 분류 1–2분, 일 최대 370건으로 소개.",
      "sources": [
        [
          "Haidian 정부 · 인증 약국 배치",
          "https://en.bjhd.gov.cn/investinginhaidian/latesttrends/202603/t20260319_4809015.shtml"
        ]
      ]
    },
    {
      "id": "c29-3",
      "company": "Galbot · 银河通用",
      "number": 3,
      "name": "춘절 공개 시연",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "호두·깨진 유리 같은 물체 핸들링과 선반 물품 꺼내기, 옷 접기를 포함한 행사 시연.",
      "sources": [
        [
          "Haidian 정부 · 인증 약국 배치",
          "https://en.bjhd.gov.cn/investinginhaidian/latesttrends/202603/t20260319_4809015.shtml"
        ]
      ]
    },
    {
      "id": "c30-1",
      "company": "UBTECH · 优必选",
      "number": 1,
      "name": "SANY RE 풍력 스마트 공장",
      "stage": "현장 실증",
      "field": "제조·조립",
      "description": "Walker S2가 볼트 슬리브를 빼고 볼트를 분류해 컨베이어에 놓는다. 꽉 찬 트레이 이송과 빈 트레이 회수도 시험.",
      "sources": [
        [
          "UBTECH 산업 응용 사례",
          "https://www.ubtrobot.com/en/humanoid/solutions/industry"
        ]
      ]
    },
    {
      "id": "c30-2",
      "company": "UBTECH · 优必选",
      "number": 2,
      "name": "NIO F2 최종 조립 스테이션",
      "stage": "현장 실증",
      "field": "제조·조립",
      "description": "Walker S가 생산라인 작업자와 함께 자동차 조립·품질 검사 과제를 수행하는 현장 적용.",
      "sources": [
        [
          "UBTECH 산업 응용 사례",
          "https://www.ubtrobot.com/en/humanoid/solutions/industry"
        ]
      ]
    },
    {
      "id": "c30-3",
      "company": "UBTECH · 优必选",
      "number": 3,
      "name": "Walker S2 자가 배터리 교체",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "배터리 상태를 확인하고 교체 스테이션으로 이동해 작업 우선순위에 따라 모듈을 교체하거나 충전한다.",
      "sources": [
        [
          "Walker S2 배터리 교체",
          "https://www.ubtrobot.com/en/humanoid/products/walker-s2"
        ]
      ]
    },
    {
      "id": "c31-1",
      "company": "Unitree Robotics",
      "number": 1,
      "name": "G1 콜라 열기",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "힘 제어형 손으로 음료 패키지를 잡고 개봉하는 연구·전시 조작.",
      "sources": [
        [
          "Unitree WRC 공식 데모",
          "https://www.unitree.com/news1/"
        ]
      ]
    },
    {
      "id": "c31-2",
      "company": "Unitree Robotics",
      "number": 2,
      "name": "G1 호두 깨기",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "호두를 파지하고 힘을 가해 껍질을 깨는 시연.",
      "sources": [
        [
          "Unitree WRC 공식 데모",
          "https://www.unitree.com/news1/"
        ]
      ]
    },
    {
      "id": "c31-3",
      "company": "Unitree Robotics",
      "number": 3,
      "name": "G1 납땜 도구 조작",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "인두를 잡아 지정 지점에 접근·접촉하는 정밀 도구 조작 시연.",
      "sources": [
        [
          "Unitree WRC 공식 데모",
          "https://www.unitree.com/news1/"
        ]
      ]
    },
    {
      "id": "c32-1",
      "company": "NEURA Robotics",
      "number": 1,
      "name": "4NE1 Wheels 세탁 전 과정",
      "stage": "공개 데모",
      "field": "가정",
      "description": "전시장 실기에서 빨래 분류, 세탁기 문 개폐, 투입·회수, 건조기 이동을 약 11분 시퀀스로 반복 실행.",
      "sources": [
        [
          "GTC Berlin 세탁 데모",
          "https://neura-robotics.com/nvidia-gtc-berlin-2026-recap/"
        ],
        [
          "Neuron AI 데모",
          "https://neura-robotics.com/neura-robotics-introduces-neuron-ai/"
        ]
      ]
    },
    {
      "id": "c32-2",
      "company": "NEURA Robotics",
      "number": 2,
      "name": "MAIRA 정밀 조작·빈 피킹",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "Automate에서 인지형 로봇팔을 사용해 빈 피킹 및 산업 정밀 작업을 소개.",
      "sources": [
        [
          "Automate 2026",
          "https://neura-robotics.com/neura-robotics-showcases-full-stack-robotics-platform-at-automate-2026/"
        ]
      ]
    },
    {
      "id": "c32-3",
      "company": "NEURA Robotics",
      "number": 3,
      "name": "LARA 팔레타이징·PCB 핸들링",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "Automate에서 박스 적재와 PCB 핸들링 응용을 시연.",
      "sources": [
        [
          "Automate 2026",
          "https://neura-robotics.com/neura-robotics-showcases-full-stack-robotics-platform-at-automate-2026/"
        ]
      ]
    },
    {
      "id": "c33-1",
      "company": "Telexistence",
      "number": 1,
      "name": "FamilyMart TX SCARA 음료 재보충",
      "stage": "현장 운영",
      "field": "리테일",
      "description": "편의점 냉장 선반의 빈자리를 확인하고 점포 후방에서 병·캔을 가져와 진열한다. 공동 발표에 300개 점포 설치 시작 명시.",
      "sources": [
        [
          "FamilyMart·Telexistence 공동 발표",
          "https://tx-inc.com/en/blog/2022/08/10/11737/"
        ]
      ]
    },
    {
      "id": "c33-2",
      "company": "Telexistence",
      "number": 2,
      "name": "TX SCARA 예외 원격 대응",
      "stage": "현장 운영",
      "field": "리테일",
      "description": "현장 재보충 중 자동 처리가 어려운 사례에 사람이 원격으로 개입할 수 있는 운영 구조.",
      "sources": [
        [
          "FamilyMart·Telexistence 공동 발표",
          "https://tx-inc.com/en/blog/2022/08/10/11737/"
        ]
      ]
    },
    {
      "id": "c34-1",
      "company": "Flexiv",
      "number": 1,
      "name": "자동차 용접 잔여물 제거",
      "stage": "현장 실증",
      "field": "제조·조립",
      "description": "용접 후 차체 부품에 남은 잔여물을 공구로 제거하면서 표면 형상에 맞춰 접촉력과 경로를 보정하는 고객 사례.",
      "sources": [
        [
          "자동차 용접 잔여물 제거",
          "https://flexiv.us/case-studies/adaptive_robot_automotive_welding_debris_removal"
        ]
      ]
    },
    {
      "id": "c34-2",
      "company": "Flexiv",
      "number": 2,
      "name": "자동차 용접 비드 연삭",
      "stage": "현장 실증",
      "field": "제조·조립",
      "description": "용접선을 따라 공구 방향과 힘을 조정하며 비드를 연삭한다.",
      "sources": [
        [
          "자동차 용접 비드 그라인딩",
          "https://www.flexiv.us/case-studies/adaptive_robot_automotive_weld_grinding"
        ]
      ]
    },
    {
      "id": "c34-3",
      "company": "Flexiv",
      "number": 3,
      "name": "패스너 분류·박스 열기·세탁물",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "Flexiv는 고객 embodied AI 플랫폼 사례에서 패스너 분류, 박스 개봉, 세탁물 핸들링 작업을 지원한다고 공개.",
      "sources": [
        [
          "Flexiv 산업 적용",
          "https://flexiv.com/application"
        ]
      ]
    },
    {
      "id": "c35-1",
      "company": "ANYbotics",
      "number": 1,
      "name": "BASF 화학 플랜트 점검",
      "stage": "현장 실증",
      "field": "순찰·검사",
      "description": "플랜트를 자율 순회하면서 게이지를 읽고 펌프·압축기 소리 및 열화상으로 고온 지점을 점검한다.",
      "sources": [
        [
          "BASF 화학 플랜트",
          "https://www.anybotics.com/news/anymal-case-basf-chemical-plant/"
        ]
      ]
    },
    {
      "id": "c35-2",
      "company": "ANYbotics",
      "number": 2,
      "name": "BASF Ludwigshafen 방폭 구역",
      "stage": "현장 실증",
      "field": "순찰·검사",
      "description": "ANYmal X가 다층 Ex-zone에서 설비의 시각·열화상 추세 및 이상 데이터를 수집한 평가.",
      "sources": [
        [
          "BASF Ludwigshafen Ex-zone",
          "https://www.anybotics.com/news/anymal-x-basf-ludwigshafen-deployment/"
        ]
      ]
    },
    {
      "id": "c35-3",
      "company": "ANYbotics",
      "number": 3,
      "name": "PETRONAS 해상 플랫폼 검사",
      "stage": "현장 실증",
      "field": "순찰·검사",
      "description": "설비 외관, 아날로그·디지털 계기, 열화상과 회전 장비 소리를 현장 시험에서 수집한다.",
      "sources": [
        [
          "PETRONAS 해상 플랫폼",
          "https://www.anybotics.com/news/anymal-robots-inspecting-petronas-offshore-platform/"
        ]
      ]
    },
    {
      "id": "c36-1",
      "company": "ROBOTIS · 로보티즈",
      "number": 1,
      "name": "양지 올리브영 양팔 포장 로봇",
      "stage": "현장 운영",
      "field": "물류",
      "description": "CJ대한통운의 실제 고객 출고 라인에서 양팔 로봇 2대가 박스 안에 완충재를 투입한다. ROBOTIS는 하드웨어 분야 협력.",
      "sources": [
        [
          "CJ대한통운 · 양지 올리브영 운영",
          "https://www.cjlogistics.com/ko/newsroom/news/NR_00001386"
        ]
      ]
    },
    {
      "id": "c36-2",
      "company": "ROBOTIS · 로보티즈",
      "number": 2,
      "name": "군포 풀필먼트센터 물류 실증",
      "stage": "현장 실증",
      "field": "물류",
      "description": "CJ대한통운과 ROBOTIS가 군포 풀필먼트센터에서 휴머노이드의 물류 운영 환경 적용 가능성을 검증.",
      "sources": [
        [
          "CJ대한통운 · 군포 현장 실증",
          "https://www.cjexpress.kr/ko/newsroom/news/NR_00001285"
        ]
      ]
    },
    {
      "id": "c37-1",
      "company": "AIDIN Robotics · 에이딘로보틱스",
      "number": 1,
      "name": "AIRO-One 빈·토트 피킹",
      "stage": "공개 데모",
      "field": "물류",
      "description": "이커머스·3PL의 토트와 빈에서 SKU를 집어 분류·키팅하는 솔루션. 공정별 그리퍼와 핸들링 로직을 맞춤 구성.",
      "sources": [
        [
          "AIRO-One 제품",
          "https://shop.aidinrobotics.co.kr/products/airo-one-l"
        ],
        [
          "에이딘 AW 2026",
          "https://www.aidinrobotics.co.kr/news/categories/news"
        ]
      ]
    },
    {
      "id": "c37-2",
      "company": "AIDIN Robotics · 에이딘로보틱스",
      "number": 2,
      "name": "AIDIN Hand Gen2 촉각 조작",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "AW 2026에서 촉각 센싱과 힘 피드백을 갖춘 인간형 핸드를 전시.",
      "sources": [
        [
          "에이딘 AW 2026",
          "https://www.aidinrobotics.co.kr/news/categories/news"
        ]
      ]
    },
    {
      "id": "c37-3",
      "company": "AIDIN Robotics · 에이딘로보틱스",
      "number": 3,
      "name": "CJ대한통운 물류용 로봇핸드",
      "stage": "파트너십",
      "field": "물류",
      "description": "CJ대한통운 물류 휴머노이드 개발에서 로봇핸드 분야로 협력. 개별 공정에서 해당 손 버전을 사용했는지는 발표에 명시되지 않음.",
      "sources": [
        [
          "CJ대한통운 하드웨어·핸드·RFM 협력",
          "https://www.cjlogistics.com/ko/newsroom/news/NR_00001386"
        ]
      ]
    },
    {
      "id": "c38-1",
      "company": "Doosan Robotics · 두산로보틱스",
      "number": 1,
      "name": "Scan & Go 대형 복합재 표면 가공",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "자율 지게차 기반으로 3D 레이저로 비정형 표면을 스캔하고 도구 경로를 생성해 샌딩·연삭·검사를 수행하는 전시 솔루션.",
      "sources": [
        [
          "두산로보틱스 CES 2026",
          "https://www.doosanrobotics.com/en/about/promotion/news/view/116"
        ]
      ]
    },
    {
      "id": "c38-2",
      "company": "Doosan Robotics · 두산로보틱스",
      "number": 2,
      "name": "AI 디팔레타이저",
      "stage": "공개 데모",
      "field": "물류",
      "description": "비전과 AI 모션 알고리즘을 이용해 적재 박스를 인식해 하역하는 전시 솔루션.",
      "sources": [
        [
          "두산로보틱스 CES 2026",
          "https://www.doosanrobotics.com/en/about/promotion/news/view/116"
        ]
      ]
    },
    {
      "id": "c39-1",
      "company": "Wandercraft",
      "number": 1,
      "name": "Renault Douai Calvin-40 생산라인",
      "stage": "현장 운영",
      "field": "제조·조립",
      "description": "Wandercraft가 Douai 공장 라인에서 Calvin-40이 작동 중이라고 공개. 타이어 묶음을 운반하는 현장 사진을 함께 제공.",
      "sources": [
        [
          "Renault Calvin 현장 사례",
          "https://www.renaultgroup.com/en/magazine/technology/calvin-a-new-generation-robot-is-born/"
        ],
        [
          "Wandercraft 연혁",
          "https://en.wandercraft.eu/about-us"
        ]
      ]
    },
    {
      "id": "c39-2",
      "company": "Wandercraft",
      "number": 2,
      "name": "Calvin 위험 부품 핸들링",
      "stage": "도입 계획",
      "field": "제조·조립",
      "description": "날카로운 부품 취급과 반복 작업을 덜어주는 용도로 공동 개발. 공개 증거에는 각 용도별 운영 수치가 없음.",
      "sources": [
        [
          "Renault Calvin 현장 사례",
          "https://www.renaultgroup.com/en/magazine/technology/calvin-a-new-generation-robot-is-born/"
        ],
        [
          "Calvin 제품",
          "https://en.wandercraft.eu/calvin"
        ]
      ]
    },
    {
      "id": "c40-1",
      "company": "XPENG · IRON",
      "number": 1,
      "name": "Guangzhou Auto Show 방문객 응대",
      "stage": "공개 데모",
      "field": "리테일",
      "description": "2026 광저우 모터쇼에서 IRON이 방문객을 맞이하고 차량을 소개하는 서비스 시연.",
      "sources": [
        [
          "XPENG Guangzhou Auto Show",
          "https://www.xpeng.com/pressroom/news/01a22aa946a7a1e838d68a02a211027f"
        ]
      ]
    },
    {
      "id": "c40-2",
      "company": "XPENG · IRON",
      "number": 2,
      "name": "IRON 생산 확대",
      "stage": "도입 계획",
      "field": "제조·조립",
      "description": "XPENG이 2027년 양산 계획을 공식 발표. 고객 생산라인에서의 구체 조작 과제는 해당 발표에 없음.",
      "sources": [
        [
          "XPENG IRON 양산 발표",
          "https://www.xpeng.com/news/01a22a694384a1e838d68a02a211027c"
        ]
      ]
    },
    {
      "id": "c41-1",
      "company": "Genesis AI",
      "number": 1,
      "name": "GENE-26.5 20단계 조리",
      "stage": "공개 데모",
      "field": "호텔·외식",
      "description": "토마토 손질과 한 손 달걀 깨기, 양손 조작을 이어서 식사를 준비하는 공개 영상.",
      "sources": [
        [
          "GENE-26.5 공식 발표",
          "https://www.genesis.ai/news/press-release-gene-265"
        ]
      ]
    },
    {
      "id": "c41-2",
      "company": "Genesis AI",
      "number": 2,
      "name": "GENE-26.5 스무디 준비",
      "stage": "공개 데모",
      "field": "호텔·외식",
      "description": "재료를 담고 붓고 갈아 낸 뒤 양손으로 컵과 용기를 조작해 서빙하는 데모.",
      "sources": [
        [
          "GENE-26.5 공식 발표",
          "https://www.genesis.ai/news/press-release-gene-265"
        ]
      ]
    },
    {
      "id": "c41-3",
      "company": "Genesis AI",
      "number": 3,
      "name": "GENE-26.5 실험실 액체 취급",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "정밀 실험기구를 들고 피펫과 용기를 조작하며 액체를 옮기는 공구 조작 데모.",
      "sources": [
        [
          "GENE-26.5 공식 발표",
          "https://www.genesis.ai/news/press-release-gene-265"
        ]
      ]
    },
    {
      "id": "c41-4",
      "company": "Genesis AI",
      "number": 4,
      "name": "GENE-26.5 와이어 하네싱",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "여러 전선을 지정 방향으로 정리하고 다발로 고정한다.",
      "sources": [
        [
          "GENE-26.5 공식 발표",
          "https://www.genesis.ai/news/press-release-gene-265"
        ]
      ]
    },
    {
      "id": "c41-5",
      "company": "Genesis AI",
      "number": 5,
      "name": "GENE-26.5 큐브 조작",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "정육면체 퍼즐을 공중에서 계속 재파지·회전하며 조작하는 시연.",
      "sources": [
        [
          "GENE-26.5 공식 발표",
          "https://www.genesis.ai/news/press-release-gene-265"
        ]
      ]
    },
    {
      "id": "c41-6",
      "company": "Genesis AI",
      "number": 6,
      "name": "GENE-26.5 한 손 다물체 분류",
      "stage": "공개 데모",
      "field": "범용 조작",
      "description": "크기가 다른 물체 네 개를 한 손으로 동시에 다루고 정해진 빈들로 분류하는 시연.",
      "sources": [
        [
          "GENE-26.5 공식 발표",
          "https://www.genesis.ai/news/press-release-gene-265"
        ]
      ]
    },
    {
      "id": "c42-1",
      "company": "Embo",
      "number": 1,
      "name": "Cortex 가구·가전 문 열기",
      "stage": "공개 데모",
      "field": "가정",
      "description": "걸어 접근한 뒤 수납장, 냉장고, 식기세척기 문과 같은 관절형 물체를 열어 여러 조작을 이어 간다.",
      "sources": [
        [
          "Embo Cortex 공식 공개",
          "https://embo.com/cortex"
        ]
      ]
    },
    {
      "id": "c42-2",
      "company": "Embo",
      "number": 2,
      "name": "Cortex 식기세척기 랙·그릇",
      "stage": "공개 데모",
      "field": "가정",
      "description": "랙을 당기고 그릇을 집는 동작을 포함한 전신 조작 시험.",
      "sources": [
        [
          "Embo Cortex 공식 공개",
          "https://embo.com/cortex"
        ]
      ]
    },
    {
      "id": "c42-3",
      "company": "Embo",
      "number": 3,
      "name": "Cortex 낙하·방해 후 복구",
      "stage": "공개 데모",
      "field": "가정",
      "description": "병이 쓰러지면 누운 자세에서 다시 잡는다. 문이나 팔에 외력이 가해진 경우 자세를 보정해 열기를 재시도한다.",
      "sources": [
        [
          "Embo Cortex 공식 공개",
          "https://embo.com/cortex"
        ]
      ]
    },
    {
      "id": "c43-1",
      "company": "Sereact",
      "number": 1,
      "name": "고객사 신발 상자 피킹",
      "stage": "현장 운영",
      "field": "물류",
      "description": "신발 상자 전용 그리퍼를 이용해 출고 피킹과 방향 지정 배치를 수행. 회사가 고객 현장 투입을 공개.",
      "sources": [
        [
          "Cortex Multi-Gripper 사례",
          "https://sereact.ai/posts/cortex-2-0-multi-gripper-generalization"
        ]
      ]
    },
    {
      "id": "c43-2",
      "company": "Sereact",
      "number": 2,
      "name": "Active Ants 등 다품종 물류 피킹",
      "stage": "현장 운영",
      "field": "물류",
      "description": "Active Ants, Austrian Post 등을 포함한 고객 현장 피킹 운영. 기업별 세부 작업 지표는 공개 범위가 다름.",
      "sources": [
        [
          "고객 운영 발표",
          "https://sereact.ai/posts/series-b"
        ]
      ]
    },
    {
      "id": "c43-3",
      "company": "Sereact",
      "number": 3,
      "name": "Otto Group 폴란드 반품 분류",
      "stage": "도입 계획",
      "field": "물류",
      "description": "반품을 양팔로 집고, 식별·상태 판정·분류하는 프로젝트. 1단계 10시스템과 조건부 2단계 추가 15시스템 계획.",
      "sources": [
        [
          "Otto Group 반품 프로젝트",
          "https://sereact.ai/posts/otto-group-returns-handling"
        ]
      ]
    },
    {
      "id": "c44-1",
      "company": "Neuromeka · 뉴로메카",
      "number": 1,
      "name": "교촌 가맹점 치킨 조리",
      "stage": "현장 운영",
      "field": "호텔·외식",
      "description": "치킨 조리 공정의 반복 작업을 Indy가 맡는다. 회사 게시 자료는 가맹점 네 곳과 교촌 R&D 센터에 도입했다고 명시.",
      "sources": [
        [
          "교촌 가맹점 조리 로봇",
          "https://www.neuromeka.com/post/%EA%B5%90%EC%B4%8C%EC%B9%98%ED%82%A8-%EC%B9%98%ED%82%A8-%EC%A1%B0%EB%A6%AC-%EB%A1%9C%EB%B4%87-%EC%84%B1%EB%8A%A5-%EB%86%92%EC%9D%B4%EA%B3%A0-%EA%B0%80%EB%A7%B9%EC%A0%90-%EC%B6%94%EA%B0%80-%EB%8F%84%EC%9E%85"
        ]
      ]
    },
    {
      "id": "c44-2",
      "company": "Neuromeka · 뉴로메카",
      "number": 2,
      "name": "HD현대삼호 OPTi 용접",
      "stage": "현장 운영",
      "field": "제조·조립",
      "description": "협소한 조선 공정 공간에서 용접 토치를 조작하는 협동로봇을 HD현대삼호에 공급한 사례.",
      "sources": [
        [
          "OPTi 용접 플랫폼",
          "https://www.neuromeka.com/opti"
        ],
        [
          "HD현대삼호 OPTi 공급",
          "https://www.neuromeka.com/post/%EB%89%B4%EB%A1%9C%EB%A9%94%EC%B9%B4-%ED%98%91%EB%8F%99%EB%A1%9C%EB%B4%87-100-%EA%B5%AD%EC%82%B0%ED%99%94-%EC%84%B1%EA%B3%B5"
        ]
      ]
    },
    {
      "id": "c44-3",
      "company": "Neuromeka · 뉴로메카",
      "number": 3,
      "name": "곡면 외판 자율용접 연구",
      "stage": "도입 계획",
      "field": "제조·조립",
      "description": "선박 곡면 외판의 용접선을 탐색하고 조립 오차와 열변형에 맞춰 궤적·조건을 보정하는 기술 개발 및 실증 과제.",
      "sources": [
        [
          "조선 자율용접 개발",
          "https://www.neuromeka.com/post/%EB%89%B4%EB%A1%9C%EB%A9%94%EC%B9%B4-%EA%B5%AD%EA%B0%80-%ED%94%BC%EC%A7%80%EC%BB%AC-ai-%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8-%EC%A3%BC%EA%B4%80-%EC%A1%B0%EC%84%A0-%EC%99%84%EC%A0%84-%EC%9E%90%EC%9C%A8%EC%9A%A9%EC%A0%91-%EA%B8%B0%EC%88%A0%EA%B0%9C%EB%B0%9C-%EC%A3%BC%EB%8F%84"
        ]
      ]
    },
    {
      "id": "c45-1",
      "company": "CarbonSix · 카본식스",
      "number": 1,
      "name": "유연 케이블 조작 (Handle Deformable Cable)",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "두 팔이 유연한 케이블을 잡고 기존 후크에서 빼낸 뒤 다른 위치로 옮긴다.",
      "sources": [
        [
          "CarbonSix 적용 사례",
          "https://www.carbon6robotics.com/ko/applications"
        ]
      ]
    },
    {
      "id": "c45-2",
      "company": "CarbonSix · 카본식스",
      "number": 2,
      "name": "유연 케이블 삽입 및 후킹 (Insert & Hook Deformable Cable)",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "자동차 조립 시연. 한 케이블 끝은 작은 구멍에 삽입하고, 다른 케이블의 고리는 코일오버에 건다.",
      "sources": [
        [
          "CarbonSix 적용 사례",
          "https://www.carbon6robotics.com/ko/applications"
        ],
        [
          "유연 케이블 삽입·후킹 공식 영상",
          "https://www.youtube.com/watch?v=lLil963slmo"
        ]
      ]
    },
    {
      "id": "c45-3",
      "company": "CarbonSix · 카본식스",
      "number": 3,
      "name": "유연 케이블 핸들링 (Deformable Cable Handling)",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "흔들리는 커넥터를 접촉으로 정렬해 돌려 끼우고, 실패하면 위치를 보정해 다시 시도한다.",
      "sources": [
        [
          "CarbonSix 적용 사례",
          "https://www.carbon6robotics.com/ko/applications"
        ]
      ]
    },
    {
      "id": "c45-4",
      "company": "CarbonSix · 카본식스",
      "number": 4,
      "name": "후크 체결 (Hook Latching)",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "얇고 반사되는 고리의 움직임에 대응해 위치 편차가 있는 엔진 블록에 후크를 체결한다.",
      "sources": [
        [
          "CarbonSix 적용 사례",
          "https://www.carbon6robotics.com/ko/applications"
        ]
      ]
    },
    {
      "id": "c45-5",
      "company": "CarbonSix · 카본식스",
      "number": 5,
      "name": "정밀 박리 (Precision Peeling)",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "자동차 휠 곡면을 따라 장력을 조절하며 보호 필름을 제거한다. 고객 과제의 반복 자율 시험을 공개했고 시험 장소는 미공개.",
      "sources": [
        [
          "CarbonSix 적용 사례",
          "https://www.carbon6robotics.com/ko/applications"
        ],
        [
          "휠 필름 박리 공개 시험",
          "https://kr.linkedin.com/posts/carbonsixrobotics_carbonsix-sigmakit-physicalai-activity-7510871303864717312-fPAE"
        ]
      ]
    },
    {
      "id": "c45-6",
      "company": "CarbonSix · 카본식스",
      "number": 6,
      "name": "양팔 협업 조작 (Coordinated Bimanual Manipulation)",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "한 팔로 투명 포장 봉지를 잡아 변형을 줄이고 다른 팔로 타이밍 벨트를 꺼낸다.",
      "sources": [
        [
          "CarbonSix 적용 사례",
          "https://www.carbon6robotics.com/ko/applications"
        ]
      ]
    },
    {
      "id": "c45-7",
      "company": "CarbonSix · 카본식스",
      "number": 7,
      "name": "정렬 (Arrangement)",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "식품 제조 응용. 불규칙하게 놓인 만두의 위치와 방향을 파악해 정해진 배열로 정돈한다.",
      "sources": [
        [
          "CarbonSix 적용 사례",
          "https://www.carbon6robotics.com/ko/applications"
        ]
      ]
    },
    {
      "id": "c45-8",
      "company": "CarbonSix · 카본식스",
      "number": 8,
      "name": "조립 (Assembly)",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "라벨 메이커 부품의 자세 편차를 보정해 삽입하고, 한 번에 맞지 않으면 자세를 조정해 다시 시도한다.",
      "sources": [
        [
          "CarbonSix 적용 사례",
          "https://www.carbon6robotics.com/ko/applications"
        ]
      ]
    },
    {
      "id": "c45-9",
      "company": "CarbonSix · 카본식스",
      "number": 9,
      "name": "탈착 (Peeling-off)",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "얇고 투명한 필름의 가장자리를 잡아 찢어지지 않도록 힘을 조절하며 벗긴다.",
      "sources": [
        [
          "CarbonSix 적용 사례",
          "https://www.carbon6robotics.com/ko/applications"
        ]
      ]
    },
    {
      "id": "c45-10",
      "company": "CarbonSix · 카본식스",
      "number": 10,
      "name": "케이블 체결 (Cable Insertion & Fastening)",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "전자제품의 유연한 케이블을 손상시키지 않도록 접촉력을 조절하며 삽입하고 체결한다.",
      "sources": [
        [
          "CarbonSix 적용 사례",
          "https://www.carbon6robotics.com/ko/applications"
        ]
      ]
    },
    {
      "id": "c45-11",
      "company": "CarbonSix · 카본식스",
      "number": 11,
      "name": "걸기 (Hanging)",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "처지거나 위치가 달라지는 가방끈·톤백 끈을 잡아 정해진 위치에 건다.",
      "sources": [
        [
          "CarbonSix 적용 사례",
          "https://www.carbon6robotics.com/ko/applications"
        ]
      ]
    },
    {
      "id": "c45-12",
      "company": "CarbonSix · 카본식스",
      "number": 12,
      "name": "집어 옮기기 (Pick & Placement)",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "식품 제조 응용. 움직이는 컨베이어의 만두를 집어 옮기고, 놓치면 다시 시도한다.",
      "sources": [
        [
          "CarbonSix 적용 사례",
          "https://www.carbon6robotics.com/ko/applications"
        ]
      ]
    },
    {
      "id": "c45-13",
      "company": "CarbonSix · 카본식스",
      "number": 13,
      "name": "고리 걸기 (Hooking)",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "움직이는 얇은 금속 고리를 인식해 집고 목표 위치에 건다.",
      "sources": [
        [
          "CarbonSix 적용 사례",
          "https://www.carbon6robotics.com/ko/applications"
        ]
      ]
    },
    {
      "id": "c45-14",
      "company": "CarbonSix · 카본식스",
      "number": 14,
      "name": "필터 분리 (Removal)",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "에어컨 필터 위치와 변형을 감지하고 걸림 상태에 맞춰 힘을 조절해 분리한다.",
      "sources": [
        [
          "CarbonSix 적용 사례",
          "https://www.carbon6robotics.com/ko/applications"
        ]
      ]
    },
    {
      "id": "c45-15",
      "company": "CarbonSix · 카본식스",
      "number": 15,
      "name": "언패킹 (Unpacking)",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "한쪽 팔로 포장을 잡은 상태에서 다른 쪽 팔로 타이밍 벨트를 분리하고 정해진 곳에 적재한다.",
      "sources": [
        [
          "CarbonSix 적용 사례",
          "https://www.carbon6robotics.com/ko/applications"
        ]
      ]
    },
    {
      "id": "c45-16",
      "company": "CarbonSix · 카본식스",
      "number": 16,
      "name": "볼트 빈 피킹 (Bolt Bin Picking)",
      "stage": "공개 데모",
      "field": "제조·조립",
      "description": "빈 속에 무작위 자세로 놓인 작은 금속 볼트의 위치와 방향을 인식해 집는다.",
      "sources": [
        [
          "CarbonSix 적용 사례",
          "https://www.carbon6robotics.com/ko/applications"
        ]
      ]
    },
    {
      "id": "unitree-dance",
      "company": "Unitree Robotics",
      "name": "G1 스틱 댄싱",
      "stage": "공식 행사·제품 소개",
      "field": "범용 조작",
      "description": "Unitree의 공식 G1 행사 자료에서 소개한 공연 동작.",
      "sources": [
        [
          "Unitree 공식 공개",
          "https://www.unitree.com/news1/"
        ]
      ]
    }
  ],
  "companies": 45,
  "surveyCases": 193,
  "mappedCases": 171,
  "originalLabels": 298
};
