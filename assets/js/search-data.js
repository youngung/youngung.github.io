// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-equipment",
          title: "equipment",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/equipment/";
          },
        },{id: "nav-lectures",
          title: "lectures",
          description: "강의자료 collection",
          section: "Navigation",
          handler: () => {
            window.location.href = "/lectures/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Youngung Jeong&#39;s CV",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-대한금속재료학회-참석",
        
          title: "대한금속재료학회 참석",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/KIM/";
          
        },
      },{id: "post-ictp-학회-참석",
        
          title: "ICTP 학회 참석",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/ICTP/";
          
        },
      },{id: "post-연구년-종료",
        
          title: "연구년 종료",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/SantaFe/";
          
        },
      },{id: "post-nist-교환-학생-소식",
        
          title: "NIST 교환 학생 소식",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/NIST_JSL/";
          
        },
      },{id: "post-2025-july-numisheet-학회-참석-및-발표",
        
          title: "2025 July, NUMISHEET 학회 참석 및 발표",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/numisheet/";
          
        },
      },{id: "post-2024-july-lanl-방문",
        
          title: "2024 July, LANL 방문",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/LANL-visit/";
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-2023-september-ictp",
        
          title: "2023 September ICTP",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/ictp/";
          
        },
      },{id: "post-u-draw-bending-c-rail-fea-with-delta-evpsc-fe",
        
          title: "U-draw bending, C-rail FEA with $\Delta$EVPSC-FE",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/dEVPSC-FE-Udraw/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/photo-gallery/";
          
        },
      },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/plotly/";
          
        },
      },{id: "post-집합조직-확산사업-워크샵-참석-및-강연",
        
          title: "집합조직 확산사업 워크샵 참석 및 강연",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/textureworkshop/";
          
        },
      },{id: "post-numisheet-2018",
        
          title: "Numisheet 2018",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/Numisheet2018/";
          
        },
      },{id: "post-dr-carlos-tome-visits-mml-cwnu",
        
          title: "Dr. Carlos Tome visits MML@CWNU",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/Carlos/";
          
        },
      },{id: "post-guests-from-kmutnb",
        
          title: "Guests from KMUTNB",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/Thai/";
          
        },
      },{id: "post-전산재료과학-모임",
        
          title: "전산재료과학 모임",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/meeting/";
          
        },
      },{id: "post-korea-japan-neutron-user-meeting",
        
          title: "Korea-Japan Neutron User Meeting",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/KJ/";
          
        },
      },{id: "post-final-성적-공지",
        
          title: "Final 성적 공지",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/Notice/";
          
        },
      },{id: "post-학회-참석",
        
          title: "학회 참석",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2017/KIMM/";
          
        },
      },{id: "post-새-구성원",
        
          title: "새 구성원",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2017/Newmembers/";
          
        },
      },{id: "post-iddrg-2017-참석-및-freiberg-방문",
        
          title: "IDDRG 2017 참석 및 Freiberg 방문",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2017/Germany/";
          
        },
      },{id: "post-첫여름방학",
        
          title: "첫여름방학",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2017/first-summer-break/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "equipment-macbook-pro-m3",
          title: 'MacBook Pro M3',
          description: "",
          section: "Equipment",handler: () => {
              window.location.href = "/equipment/MBPm3/";
            },},{id: "equipment-abaqus",
          title: 'ABAQUS',
          description: "",
          section: "Equipment",handler: () => {
              window.location.href = "/equipment/abaqus/";
            },},{id: "equipment-dic-aramis-3d",
          title: 'DIC (Aramis 3D)',
          description: "",
          section: "Equipment",handler: () => {
              window.location.href = "/equipment/dic/";
            },},{id: "equipment-imac-pro",
          title: 'iMac Pro',
          description: "",
          section: "Equipment",handler: () => {
              window.location.href = "/equipment/iMP/";
            },},{id: "equipment-tensile-tester",
          title: 'tensile tester',
          description: "",
          section: "Equipment",handler: () => {
              window.location.href = "/equipment/tensile/";
            },},{id: "equipment-windows-workstation",
          title: 'Windows workstation',
          description: "",
          section: "Equipment",handler: () => {
              window.location.href = "/equipment/win19/";
            },},{id: "equipment-windows-workstation",
          title: 'Windows workstation',
          description: "",
          section: "Equipment",handler: () => {
              window.location.href = "/equipment/win21/";
            },},{id: "lectures-데이터-재료과학",
          title: '데이터 재료과학',
          description: "데이터 분석/해석 및 시각화(그래프) 등 기초 컴퓨터 활용 능력",
          section: "Lectures",handler: () => {
              window.location.href = "/lectures/1_2_data_mse/";
            },},{id: "lectures-수치해석",
          title: '수치해석',
          description: "재료공학도를 위한 수치해석",
          section: "Lectures",handler: () => {
              window.location.href = "/lectures/2_1_numerical_analysis/";
            },},{id: "lectures-이동현상",
          title: '이동현상',
          description: "재료공학도를 위한 운동량, 열 및 물질 전달",
          section: "Lectures",handler: () => {
              window.location.href = "/lectures/2_2_transport/";
            },},{id: "lectures-소성가공역학",
          title: '소성가공역학',
          description: "",
          section: "Lectures",handler: () => {
              window.location.href = "/lectures/3_1_metal_plasticity/";
            },},{id: "lectures-다결정-소성-이론",
          title: '다결정 소성 이론',
          description: "",
          section: "Lectures",handler: () => {
              window.location.href = "/lectures/5_1_polycrystalline_Plasticity/";
            },},{id: "news-정의찬-학생이-석사과정연구장려금지원사업-에-선정되었습니다-trophy",
          title: '정의찬 학생이 ‘석사과정연구장려금지원사업’에 선정되었습니다. :trophy:',
          description: "",
          section: "News",},{id: "news-홈페이지를-개편했습니다-sparkles-sunglasses",
          title: '홈페이지를 개편했습니다. :sparkles: :sunglasses:',
          description: "",
          section: "News",},{id: "news-전보혜-학생이-독일-rwth-aachen-아헨공대-의-port-to-europe-postdoc-fellowship에-선정되었습니다-clap",
          title: '전보혜 학생이 독일 RWTH Aachen(아헨공대)의 ‘Port to Europe’ Postdoc Fellowship에 선정되었습니다. :clap:',
          description: "",
          section: "News",},{id: "news-전보혜-학생-박사학위-디펜스를-성공적으로-마무리-했습니다-trophy",
          title: '전보혜 학생 박사학위 디펜스를 성공적으로 마무리 했습니다 :trophy:',
          description: "",
          section: "News",},{id: "news-대한금속재료학회-청웅상-수상-beers",
          title: '대한금속재료학회 청웅상 수상 :beers:',
          description: "",
          section: "News",},{id: "news-소성가공-중간고사-성적",
          title: '소성가공 중간고사 성적',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_06/";
            },},{id: "news-데이터재료과학-중간고사-성적",
          title: '데이터재료과학 중간고사 성적',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_07/";
            },},{id: "news-황경원-학생-논문-게재수락-thumbsup",
          title: '황경원 학생 논문 게재수락 :thumbsup:',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_08/";
            },},{id: "news-전보혜-박사-논문-게재수락-thumbsup",
          title: '전보혜 박사 논문 게재수락 :thumbsup:',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_09/";
            },},{id: "news-한국연구재단-우수연구-핵심연구-글로벌-매칭형-선정-clap",
          title: '한국연구재단 우수연구-핵심연구 (글로벌 매칭형) 선정 :clap:',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_10/";
            },},{id: "news-ijp-논문-게재수락-clap",
          title: 'IJP 논문 게재수락 :clap:',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_11/";
            },},{id: "news-데이터재료과학-최종-성적",
          title: '데이터재료과학 최종 성적',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_12/";
            },},{id: "news-소성가공-최종-성적",
          title: '소성가공 최종 성적',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_13/";
            },},{id: "news-다결정-소성-이론-최종-성적",
          title: '다결정 소성 이론 최종 성적',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_14/";
            },},{id: "news-정의찬-학생이-소성가공학회-진합-학술상-수상자로-선정되었습니다-축하합니다-trophy",
          title: '정의찬 학생이 소성가공학회 진합 학술상 수상자로 선정되었습니다. 축하합니다! :trophy:',
          description: "",
          section: "News",},{id: "projects-vpsc-evpsc-기반-마그네슘-이원계-합금의-전위활성도-평가",
          title: 'VPSC/EVPSC 기반 마그네슘 이원계 합금의 전위활성도 평가',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/22_KIMS/";
            },},{id: "projects-밸브-스핀들-및-시트링-유한요소-해석",
          title: '밸브 스핀들 및 시트링 유한요소 해석',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/23_KSP/";
            },},{id: "projects-개인연구-중견",
          title: '개인연구(중견)',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/23_midcarrier/";
            },},{id: "projects-전동기-자석-부착용-본딩제의-고온-인장전단-물성-평가",
          title: '전동기 자석 부착용 본딩제의 고온 인장전단 물성 평가',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/25_Hyosung/";
            },},{id: "projects-smr2-국가연구소-nrl-2-0",
          title: 'SMR2 국가연구소(NRL 2.0)',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/26_SMR2/";
            },},{id: "projects-열간변형-프리폼-형상-최적화",
          title: '열간변형 프리폼 형상 최적화',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/26_Seah/";
            },},{id: "projects-연구재단-우수핵심연구-글로벌-매칭형",
          title: '연구재단 우수핵심연구 (글로벌 매칭형))',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/27_%EC%9A%B0%EC%88%98%ED%95%B5%EC%8B%AC%EC%97%B0%EA%B5%AC/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6A%65%6F%6E%67@%63%68%61%6E%67%77%6F%6E.%61%63.%6B%72", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=ANercDoAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
