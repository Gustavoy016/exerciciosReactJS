function Ex4() {

    const numeros = [5, 10, 15,3,3,3,3,3,3,3,3,3]
    const filtro = numeros.find(n => n == 3 )
    let soma = 0

    for (let contadora = 0; contadora < numeros.length; contadora++) {
        soma += numeros[contadora]
    }

    return (
        <div>
            <p>{filtro}</p>
            <p>{soma}</p>
            <p>{numeros.length}</p>
        </div>
    );
}

export default Ex4;