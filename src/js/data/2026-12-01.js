dataSetVersion = "2026-12-01";
dataSet[dataSetVersion] = {};

dataSet[dataSetVersion].options = [
  {
    name: "Filter by Verses",
    key: "verses",
    tooltip: "Check this to restrict to certain verses.",
    checked: true,
    sub: [
      { name: "Florilegium", key: "FLG" },
      { name: ".entourage", key: "ETG" },
      { name: "#SubjectMadness!", key: "SM" },
    ]
  },
  {
    name: "Male Characters",
    key: "notfemale",
    tooltip: "Check this to remove all non-female characters.",
    checked: false
  },
  {
    name: "Female Characters",
    key: "notmale",
    tooltip: "Check this to remove all non-male characters.",
    checked: false
  }
];

dataSet[dataSetVersion].characterData = [
  {
    name: "Kei Shindoune",
    img: "flg01.png",
    opts: {
      verses: ["FLG"],
      notfemale: true 
    }
  },
  {
    name: "Kairi Hiiragizawa",
    img: "flg02.png",
    opts: {
      verses: ["FLG"],
      notmale: true 
    }
  },
  {
    name: "Yuu Naemoto",
    img: "flg03.png",
    opts: {
      verses: ["FLG"],
      notfemale: true 
    }
  },
  {
    name: "Kai Shindoune",
    img: "flg04.png",
    opts: {
      verses: ["FLG"],
      notmale: true 
    }
  },
  {
    name: "Moira Verogli",
    img: "flg05.png",
    opts: {
      verses: ["FLG"],
      notmale: true 
    }
  },
  {
    name: "Yuuya Hondou",
    img: "flg06.png",
    opts: {
      verses: ["FLG"],
      notfemale: true 
    }
  },
  {
    name: "Yuuma Hondou",
    img: "flg07.png",
    opts: {
      verses: ["FLG"],
      notfemale: true 
    }
  },
  {
    name: "Sanae Konishi",
    img: "flg08.png",
    opts: {
      verses: ["FLG"],
      notmale: true 
    }
  },
  {
    name: "Riho Sanada",
    img: "flg09.png",
    opts: {
      verses: ["FLG"],
      notmale: true 
    }
  },
  {
    name: "Kyle Verogli",
    img: "flg10.png",
    opts: {
      verses: ["FLG"],
      notfemale: true 
    }
  },
  {
    name: "Harley Wiese",
    img: "flg11.png",
    opts: {
      verses: ["FLG"],
      notfemale: true 
    }
  },
  {
    name: "Fleur Pratt",
    img: "flg12.png",
    opts: {
      verses: ["FLG"],
      notmale: true 
    }
  },
  {
    name: "Ayana Tateishi",
    img: "flg13.png",
    opts: {
      verses: ["FLG"],
      notmale: true 
    }
  },
  {
    name: "Ryousuke Tateishi",
    img: "flg14.png",
    opts: {
      verses: ["FLG"],
      notfemale: true 
    }
  },
  {
    name: "Claire-Ann Verogli",
    img: "flg15.png",
    opts: {
      verses: ["FLG"],
      notmale: true 
    }
  },
  {
    name: "Yomi Hondou",
    img: "flg16.png",
    opts: {
      verses: ["FLG"],
      notmale: true 
    }
  },
  {
    name: "Taiga Hondou",
    img: "flg17.png",
    opts: {
      verses: ["FLG"],
      notfemale: true 
    }
  },
  {
    name: "Asca Verogli",
    img: "flg18.png",
    opts: {
      verses: ["FLG"],
      notfemale: true 
    }
  },
  {
    name: "Physics",
    img: "sm01.png",
    opts: {
      verses: ["SM"],
      notfemale: true 
    }
  },
  {
    name: "Chemistry",
    img: "sm02.png",
    opts: {
      verses: ["SM"],
      notfemale: true 
    }
  },
  {
    name: "Biology",
    img: "sm03.png",
    opts: {
      verses: ["SM"],
      notmale: true 
    }
  },
  {
    name: "Geography",
    img: "sm04.png",
    opts: {
      verses: ["SM"],
      notfemale: true 
    }
  },
  {
    name: "Sociology",
    img: "sm05.png",
    opts: {
      verses: ["SM"],
      notmale: true 
    }
  },
  {
    name: "Economics",
    img: "sm06.png",
    opts: {
      verses: ["SM"],
      notfemale: true 
    }
  },
  {
    name: "Psychology",
    img: "sm07.png",
    opts: {
      verses: ["SM"],
      notfemale: true 
    }
  },
  {
    name: "History",
    img: "sm08.png",
    opts: {
      verses: ["SM"],
      notmale: true 
    }
  },
  {
    name: "The Arts",
    img: "sm09.png",
    opts: {
      verses: ["SM"],
      notfemale: true 
    }
  },
  {
    name: "Civics",
    img: "sm10.png",
    opts: {
      verses: ["SM"],
      notmale: true 
    }
  },
  {
    name: "Religion Studies",
    img: "sm11.png",
    opts: {
      verses: ["SM"],
      notfemale: true 
    }
  },
  {
    name: "Linguistics",
    img: "sm12.png",
    opts: {
      verses: ["SM"],
      notmale: true 
    }
  },
  {
    name: "Mathematics",
    img: "sm13.png",
    opts: {
      verses: ["SM"],
      notmale: true 
    }
  },
  {
    name: "Informatics",
    img: "sm14.png",
    opts: {
      verses: ["SM"],
      notfemale: true 
    }
  },
  {
    name: "Environment Education",
    img: "sm15.png",
    opts: {
      verses: ["SM"],
      notmale: true 
    }
  },
  {
    name: "Physical Education",
    img: "sm16.png",
    opts: {
      verses: ["SM"],
      notmale: true 
    }
  },
  {
    name: "Family and Consumer Science",
    img: "sm17.png",
    opts: {
      verses: ["SM"],
      notmale: true 
    }
  },
  {
    name: "Philosophy",
    img: "sm18.png",
    opts: {
      verses: ["SM"],
      notfemale: true 
    }
  },
  {
    name: "Esther Weidmann",
    img: "etg01.png",
    opts: {
      verses: ["ETG"],
      notmale: true 
    }
  },
  {
    name: "Nataniela Kaplanski",
    img: "etg02.png",
    opts: {
      verses: ["ETG"]
    }
  },
  {
    name: "Yuriya Kalashnikov",
    img: "etg03.png",
    opts: {
      verses: ["ETG"],
      notfemale: true 
    }
  },
 {
    name: "Keira Hawthorne",
    img: "etg04.png",
    opts: {
      verses: ["ETG"],
      notmale: true 
    }
  },
  {
    name: "Geoffrey Bailey-Meagher",
    img: "etg05.png",
    opts: {
      verses: ["ETG"],
      notfemale: true 
    }
  },
  {
    name: "Mikail Arshavin",
    img: "etg06.png",
    opts: {
      verses: ["ETG"],
      notfemale: true 
    }
  },
  {
    name: "Attila Rafal Shafi",
    img: "etg07.png",
    opts: {
      verses: ["ETG"],
      notfemale: true 
    }
  },
  {
    name: "Phillia Pinho",
    img: "etg08.png",
    opts: {
      verses: ["ETG"],
      notmale: true 
    }
  },
  {
    name: "Imogen Langley",
    img: "etg09.png",
    opts: {
      verses: ["ETG"],
      notmale: true 
    }
  },
  {
    name: "Bayuwira Natanegara",
    img: "etg10.png",
    opts: {
      verses: ["ETG"],
      notfemale: true 
    }
  },
  {
    name: "Felicia Morra",
    img: "etg11.png",
    opts: {
      verses: ["ETG"],
      notmale: true 
    }
  },
  {
    name: "Kaylynn Yeager",
    img: "etg12.png",
    opts: {
      verses: ["ETG"],
      notmale: true 
    }
  },
  {
    name: "Sister Addie",
    img: "etg13.png",
    opts: {
      verses: ["ETG"],
      notmale: true 
    }
  },
  {
    name: "Sister Kalli",
    img: "etg14.png",
    opts: {
      verses: ["ETG"],
      notmale: true 
    }
  },
  {
    name: "Sister Riella",
    img: "etg15.png",
    opts: {
      verses: ["ETG"],
      notmale: true 
    }
  },
  {
    name: "Sister Mira",
    img: "etg16.png",
    opts: {
      verses: ["ETG"],
      notmale: true 
    }
  },
  {
    name: "Thaddeus Xanthos",
    img: "etg17.png",
    opts: {
      verses: ["ETG"],
      notfemale: true 
    }
  },
  {
    name: "Kwan Wei",
    img: "etg18.png",
    opts: {
      verses: ["ETG"],
      notmale: true 
    }
  },
  {
    name: "Darayavaus Shiraz",
    img: "etg19.png",
    opts: {
      verses: ["ETG"],
      notfemale: true 
    }
  },
  {
    name: "Erraine George",
    img: "etg20.png",
    opts: {
      verses: ["ETG"],
      notmale: true 
    }
  },
  {
    name: "Alexia Meagher",
    img: "etg21.png",
    opts: {
      verses: ["ETG"],
      notmale: true 
    }
  },
  {
    name: "Thomas Yorkshire",
    img: "etg22.png",
    opts: {
      verses: ["ETG"],
      notfemale: true 
    }
  }
];
