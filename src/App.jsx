import { useState } from 'react';
import './App.css'

function App() {

  const [records, setRecords] = useState([]);
  const [studyContent, setStudyContent] = useState("");
  const [studyTime, setStudyTime] = useState(0);
  const [error, setError] = useState("");
  const [sumTime, setSumTime] = useState(0);

  const onChangeStudyContent = (e) => setStudyContent(e.target.value);
  const onChangeStudyTime = (e) => setStudyTime(e.target.value);
  const onClickAdd = () => {
    if (studyContent === "" || studyTime === "" || studyTime === 0) {
      setError("入力されていない項目があります");
    } else if (!Number.isInteger(Number(studyTime.trim()))) {
      setError("学習時間は整数で入力してください")
    } else {
      const newRecords = [...records, { title: studyContent, time: studyTime }];
      setRecords(newRecords);
      
      const newSumTime = newRecords.reduce((accumlator, currentValue) => accumlator + parseInt(currentValue.time)
      , 0);
      setSumTime(newSumTime);

      setStudyContent("");
      setStudyTime(0);
      setError("");
    }
  };

  return (
    <>
      <h1>学習記録一覧</h1>
      <label>学習内容<input value={studyContent} onChange={onChangeStudyContent} /></label><br />
      <label>学習時間<input type="number" value={studyTime} onChange={onChangeStudyTime} />時間</label><br />
      <p>入力されている学習内容：{studyContent}</p>
      <p>入力されている時間：{studyTime}時間</p>
      {records.map((record) => (
          <p key={record}>{record.title} {record.time}時間</p>
        )
      )}
      <button onClick={onClickAdd}>登録</button>
      { error && <p>{error}</p> }
      <p>合計時間：{sumTime}/1000(h)</p>
    </>
  );
};

export default App
