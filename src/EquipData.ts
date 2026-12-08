export type StatKey ='STR'|'DEX'|'AGI'|'INT'|'VIT'|'LUK';

export type EquipItem = {
  id:string;
  name:string;
  pattern?:string;
  ratios?:Partial<Record<StatKey, number>>;
};

export const ENHANCE_TABLES: Record<string, number[]>={
  A:[11,24,45,79,141,254,470,888,1704,3309,6482,12775],
  B:[13,29,53,92,159,280,505,936,1771,3404,6617,12970,25568],
  C:[18,42,74,123,204,342,591,1056,1939,3640,6955],
  D:[19,44,78,130,213,354,609,1080,1972,3688,7022,13554],
  E:[26,61,108,175,277,443,731,1249,2207,4020,7496]
}

export type CategoryEquipMap = Record<string,EquipItem[]>;

export const WEAPON_DATA: CategoryEquipMap = {
  none: [
    {id: 'none', name: '--'}
  ],
  F:[
    {id:'none', name:'--'},
    {id:'w_f1', name:'こんぼう', pattern: 'A', ratios:{STR:100}},
  ],
};

export const HEAD_DATA: CategoryEquipMap = {
  none: [{id: 'none', name: '--'}],
  F:[
    {id:'none', name:'--'},
    {id:'h_f1', name:'ベレー帽', pattern: 'A',ratios:{INT:60,LUK:40}},
  ],
};

export const BODY_DATA: CategoryEquipMap = {
  none: [{id: 'none', name: '--'}],
  F:[
    {id:'none', name:'--'},
    {id:'b_f1', name:'くさりかたびら', pattern: 'A',ratios:{VIT:100}},
  ]
};

export const FOOT_DATA: CategoryEquipMap = {
  none: [{id: 'none', name: '--'}],
  F:[
    {id:'none', name:'--'},
    {id:'f_f1', name:'レーザーブーツ', pattern: 'A',ratios:{STR:20,DEX:20,AGI:40,VIT:20}},
  ]
};

export const ACCESSORY_DATA: CategoryEquipMap = {
  none: [{id: 'none', name: '--'}],
  F:[
    {id:'none', name:'--'},
    {id:'a_f1', name:'銅の指輪', pattern: 'A',ratios:{STR:20,DEX:20,AGI:20,INT:20,VIT:20}},
  ]
};