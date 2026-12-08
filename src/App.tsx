import { useState } from 'react'
import { type EquipItem, type CategoryEquipMap,type StatKey, WEAPON_DATA, HEAD_DATA, BODY_DATA, FOOT_DATA, ACCESSORY_DATA, ENHANCE_TABLES } from './EquipData';
type EquipSlotProps = {
  label: string;
  slotData: CategoryEquipMap;
  onSelect: (data: SelectedEquip) => void;
};

type SelectedEquip = {
  item: EquipItem;
  enhance: number;
};

const ENHANCE_LEVEL =[0,1,2,3,4,5,6,7,8,9,10,11,12];

function EquipSlot({label,slotData,onSelect }: EquipSlotProps){
  const ranks = Object.keys(slotData);

  const [rank, setRank] = useState<string>(ranks[0]);
  const [equipId, setEquipId] = useState<string>(slotData[ranks[0]][0].id);
  const [enhance, setEnhance] = useState<number>(0);

  const isNone = equipId === 'none';
  
  const currentList = slotData[rank];

  const handleRankChange = (newRank: string) => {
    setRank(newRank);
    const firstItem = slotData[newRank][0];
    setEquipId(firstItem.id);

    const nextEnhance = firstItem.id === 'none' ? 0 : enhance;
    setEnhance(nextEnhance)

    onSelect({ item: firstItem, enhance: nextEnhance });
  };

  const handleEquipChange = (newId: string) => {
    setEquipId(newId)
    const foundItem = currentList.find((item) => item.id===newId);
    if(foundItem) {
      const nextEnhance = foundItem.id === 'nome' ? 0 : enhance;
      setEnhance(nextEnhance);

      onSelect({ item: foundItem, enhance: nextEnhance});
    }
  };

  const handleEnhanceChange = (newEnhance: number) => {
    setEnhance(newEnhance);
    const currentItem = currentList.find((item) => item.id === equipId) || currentList[0];
    onSelect({ item: currentItem, enhance: newEnhance });
  }

  const currentItem = currentList.find((item) => item.id === equipId);
  const slotCoP = 
    currentItem?.pattern && ENHANCE_TABLES[currentItem.pattern]
      ? (ENHANCE_TABLES[currentItem.pattern][enhance] ?? 0)
      : 0;
  const commonVal = 2** enhance;
  const uniqueTotal = slotCoP-commonVal*6;

  const slotStatTexts = STAT_KEYS.map((key)=>{
    const ratio = currentItem?.ratios?.[key] ?? 0;
    const val = Math.round(commonVal+uniqueTotal*(ratio/100));
    return val > 0? `${key}+${val.toLocaleString()}`:null;
  }).filter(Boolean);

  return (
    <div style={{display: 'flex', gap: '8px', alignItems: 'center'}}>
      <span style={{width: '120px'}}>{label}:</span>

      <select value={rank} onChange={(e)=>handleRankChange(e.target.value)}>
        {ranks.map((r)=>(
          <option key={r} value={r}>
            {r==='none' ? '--' :r}
          </option>
        ))}
      </select>

      <select value={equipId} onChange={(e) => handleEquipChange(e.target.value)}>
        {currentList.map((item) => (
          <option key={item.id} value={item.id}>
            {item.name}
          </option>
        ))}
      </select>

      <select value={enhance} disabled={isNone} onChange={(e) => handleEnhanceChange(Number(e.target.value))}>
        {isNone ? (
          <option value={0}>--</option>
        ) : (
          ENHANCE_LEVEL.map((lv) => (
            <option key={lv} value={lv}>
              +{lv}
            </option>
          ))
        )}
      </select>
      <span style={{marginLeft: '8px', color: '#555', fontSize: '14px'}}>
        {isNone ? '': `戦闘力: ${slotCoP.toLocaleString()}`}
      </span>
      <span style={{marginLeft:'12px',color:'#2e7d32',fontSize:'13px'}}>
        {isNone?'':slotStatTexts.join(' / ')}
      </span>
    </div>
  );
};

const STAT_KEYS: StatKey[] = ['STR','DEX','AGI','INT','VIT','LUK'];

export default function App() {
  const [rightHand, setRightHand] = useState<SelectedEquip>({ item:WEAPON_DATA.none[0], enhance: 0});
  const [leftHand, setLeftHand]   = useState<SelectedEquip>({ item:WEAPON_DATA.none[0], enhance: 0});
  const [head, setHead]           = useState<SelectedEquip>({ item:HEAD_DATA.none[0], enhance: 0});
  const [body, setBody]           = useState<SelectedEquip>({ item:BODY_DATA.none[0], enhance: 0});
  const [foot, setFoot]           = useState<SelectedEquip>({ item:FOOT_DATA.none[0], enhance: 0});
  const [acc1, setAcc1]           = useState<SelectedEquip>({ item:ACCESSORY_DATA.none[0], enhance: 0});
  const [acc2, setAcc2]           = useState<SelectedEquip>({ item:ACCESSORY_DATA.none[0], enhance: 0});

  const getEquipCoP = (slot: SelectedEquip): number => {
    const patternName = slot.item.pattern;
    if (!patternName) return 0;

    const table = ENHANCE_TABLES[patternName];
    if (!table) return 0;

    return table[slot.enhance] ?? 0;
  }

  const allEquips = [rightHand, leftHand, head, body, foot, acc1, acc2];

  const totalCoP = allEquips.reduce((sum, slot) => sum + getEquipCoP(slot), 0);

  const getEquipStsts = (slot:SelectedEquip): Record<StatKey, number> => {
    const result: Record<StatKey, number>={STR:0,DEX:0,AGI:0,INT:0,VIT:0,LUK:0};
    if(!slot.item.pattern) return result;
    const cop = getEquipCoP(slot);
    const commonVal = 2**slot.enhance;
    const uniqueTotal = cop-commonVal*6;

    STAT_KEYS.forEach((key) => {
      const stats = slot.item.ratios?.[key] ?? 0;
      const uniqueVal = uniqueTotal*(stats/100);
      result[key] = Math.round(commonVal+uniqueVal);
    });
    return result;
  };
  const totalStats = STAT_KEYS.reduce((acc, key) =>{
    const sum = allEquips.reduce((s,slot)=>s+getEquipStsts(slot)[key],0);
    acc[key]=sum;
    return acc;
  }, {STR:0,DEX:0,AGI:0,INT:0,VIT:0,LUK:0} as Record<StatKey,number>);

  return (
    <div style={{padding: '20px', fontFamily: 'sans-serif'}}>
      <h2>装備ステータスシミュレーター</h2>
      <div style={{display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px'}}>
        <EquipSlot label="武器（右手）" slotData={WEAPON_DATA} onSelect={setRightHand} />
        <EquipSlot label="武器（左手）" slotData={WEAPON_DATA} onSelect={setLeftHand} />
        <EquipSlot label="頭具" slotData={HEAD_DATA} onSelect={setHead} />
        <EquipSlot label="防具" slotData={BODY_DATA} onSelect={setBody} />
        <EquipSlot label="足具" slotData={FOOT_DATA} onSelect={setFoot} />
        <EquipSlot label="アクセサリー" slotData={ACCESSORY_DATA} onSelect={setAcc1} />
        <EquipSlot label="アクセサリー" slotData={ACCESSORY_DATA} onSelect={setAcc2} />
      </div>

      <div style={{padding: '16px', backgroundColor: '#f5f5f5', borderRadius: '8px'}}>
        <h3>装備の戦闘力</h3>
        <p>{totalCoP}</p>
        <h3>装備のステータス補正</h3>
        <div style={{display:'flex',gap:'16px',flexWrap:'warp',justifyContent:'center'}}>
          {STAT_KEYS.map((key)=>(
            <div key={key}>
              <strong>{key}</strong>+{totalStats[key].toLocaleString()}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
