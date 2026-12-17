export function CardLanding(props : {
    text : string,
    image : string,
    align : string,
    position : string,
    id: string
}){
    return (
        <>
            <div className={`flex flex-col absolute ${props.position}`} id={props.id}>
                <p className={`text-[20px] font-medium text-${props.align}`}>{props.text}</p>
                <img src={props.image} alt="" className="h-50 w-90 rounded-[30px] object-cover shadow-xl/25" />
            </div>
        </>
    )
}