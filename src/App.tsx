import { useState } from 'react'
import { type EquipItem, type CategoryEquipMap, WEAPON_DATA, HEAD_DATA, BODY_DATA, FOOT_DATA, ACCESSORY_DATA, ENHANCE_TABLES } from './EquipData';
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
    </div>
  );
};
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
      </div>
    </div>
  );
};
