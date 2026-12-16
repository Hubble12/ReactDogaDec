export default function Statistics({osszesTanulo, aktivTanulo, osszesProjekt, befejezettProjekt}){
    return(
        <>
            <table className="statisztika">
                <tr><td>Mutató</td><td>Kiinduló érték</td></tr>
                <tr><td>Összes tanuló</td><td>{osszesTanulo}</td></tr>
                <tr><td>Aktív tanuló</td><td>{aktivTanulo}</td></tr>
                <tr><td>Összes projekt</td><td>{osszesProjekt}</td></tr>
                <tr><td>Befejezett projekt</td><td>{befejezettProjekt}</td></tr>
            </table>
        </>
    )
}