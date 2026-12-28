// เพิ่ม/ลบช่องที่นี่ที่เดียว — url ต้องเป็น https (เว็บ https เล่นสตรีม http ไม่ได้)
var STATIONS = [
  { group: 'เพลงลูกทุ่ง', items: [
    { id: 'rakthai90', no: '90',   name: 'ลูกทุ่งรักไทย',    url: 'https://radio11.plathong.net/8896/;stream.mp3' },
    { id: 'fm95',      no: '95',   name: 'ลูกทุ่งมหานคร',    url: 'https://play-fm95.mcot.net/fm95/fm95.m3u8' },
    { id: 'looktungnet', no: 'เน็ต', name: 'ลูกทุ่งเน็ตเวิร์ก', url: 'https://media.login.in.th/shoutcast/8200' }
  ]},
  { group: 'ธรรมะ', items: [
    { id: 'dhammahome', no: 'ธรรม', name: 'บ้านธัมมะ',       url: 'https://radio10.plathong.net/7238/;stream.mp3' },
    { id: 'sangkatan',  no: 'ธรรม', name: 'สังฆทานธรรม',     url: 'https://cdn-th2.livestreaming.in.th/shoutcast/8615' }
  ]},
  { group: 'ข่าว', items: [
    { id: 'fm1005', no: '100.5', name: 'ข่าว อสมท',          url: 'https://play-fm1005.mcot.net/fm1005/fm1005.m3u8' },
    { id: 'nbt925', no: '92.5',  name: 'วิทยุแห่งประเทศไทย',  url: 'https://cdn-edge.iiptvcdn.com/radio_edge/45d4-d521-cbfc-d686-0123/playlist.m3u8' },
    { id: 'am891',  no: '891',   name: 'วิทยุแห่งประเทศไทย เอเอ็ม', url: 'https://cdn-edge.iiptvcdn.com/radio_edge/51dd-90a9-c6ae-c7f7-49d4/playlist.m3u8' }
  ]},
  { group: 'เพลงสบาย ๆ', items: [
    { id: 'cool93', no: '93', name: 'คูล ฟาเรนไฮต์', url: 'https://coolism-web3rd.cdn.byteark.com/stream/1/' }
  ]}
];
