
import { Bar ,Line,Pie} from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';


function Graph(fromlocal) {
const labelsarr=  fromlocal.dataFromDl.kods.map((kod: any) => kod.val)
let dataforgrapharr=[]


fromlocal.dataFromDl.expdata.forEach((datavalue,index)=>{
  console.log(datavalue)
  {if (datavalue.rectype>dataforgrapharr.length-1){
    dataforgrapharr.push([])
  }
  dataforgrapharr[datavalue.rectype].push(index)
  }
})


// 1. Register the structural components you need
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);


  // 2. Define configuration options
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: ' Sales Data',
      },
    },
  };

  // 3. Define dataset labels and values
  const data = {
    labels: Array.isArray(fromlocal?.dataFromDl?.kods)
      ? fromlocal.dataFromDl.kods.map((kod: any) => kod.val)
      : [],
    datasets: [
      {
        label: labelsarr[0],
        data: dataforgrapharr[0] ?? [],
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
      },
      {
        label: labelsarr[1],
        data: dataforgrapharr[1] ?? [],
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
      },
    ],
  };

  // 4. Render the component wrapping the canvas
  return (
    <div style={{ width: '700px', margin: '0 auto' }}>
      <Bar options={options} data={data} />
    </div>
  );
}

export default Graph
