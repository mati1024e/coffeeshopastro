export function formatDate(dateStr:string):string{
    const date = new  Date(dateStr)
    return new Intl.DateTimeFormat('es-Cl',{
        weekday:'long',
        year:'numeric',
        month:'long',
        day:'numeric'
    }).format(date)
}

export function formatMoney(money:number):string{
    return new Intl.NumberFormat('es-Cl',{
        style:'currency',
        currency:'CLP'
    }).format(money)
}

export function nullToEmptyString(arg:unknown){
    return arg ?? ''
}