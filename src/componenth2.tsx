type Myh2Props1 = {
    mymsg: string
    n:number
}

function Myh2({ mymsg ,n}: Myh2Props1) {
    return (
        <>
            <h2>{mymsg+n}</h2>
        </>
    )
}

export default Myh2;        