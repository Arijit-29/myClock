import { useEffect, useState } from "react";

const Clock=()=>{
  const [time, setTime] = useState(new Date());
    const tickSound = new Audio("/clock-ticking.mp3");
  // update every second
  useEffect(() => {
    const interval = setInterval(() => {setTime(new Date());
        tickSound.currentTime=0;
        tickSound.play().catch(()=>{});
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Calculate degrees for each hand
  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();
  const date=time.getDate();
  const month=time.getMonth();
  const year=time.getFullYear();
  const secondDeg = seconds * 6; // 360/60
  const minuteDeg = minutes * 6 + seconds * 0.1; // 6° per minute + adjustment
  const hourDeg = (hours % 12) * 30 + minutes * 0.5; // 30° per hour + adjustment
return(
    <div className="clock">
        <div className="hand hour" style={{transform: `translate(-50%) rotate(${hourDeg}deg)`}}></div>
        <div className="hand minute" style={{transform: `translate(-50%) rotate(${minuteDeg}deg)` }}></div>
        <div className="hand second" style={{ transform: `translate(-50%) rotate(${secondDeg}deg)` }}></div>

        <div className="number number1">
            <div>1</div>
        </div>
        <div className="number number2">
            <div>2</div>
        </div>
        <div className="number number3">
            <div>3</div>
        </div>
        <div className="number number4">
            <div>4</div>
        </div>
        <div className="number number5">
            <div>5</div>
        </div>
        <div className="number number6">
            <div>6</div>
        </div>
        <div className="number number7">
            <div>7</div>
        </div>
        <div className="number number8">
            <div>8</div>
        </div>
        <div className="number number9">
            <div>9</div>
        </div>
        <div className="number number10">
            <div>10</div>
        </div>
        <div className="number number11">
            <div>11</div>
        </div>
        <div className="number number12">
            <div>12</div>
        </div>
        <div className="digital time">{`${hours}:${minutes}:${seconds}`}</div>
        <div className="digital date">{`${date}/${month+1}/${year}`}</div>
    </div>
)
}
export default Clock