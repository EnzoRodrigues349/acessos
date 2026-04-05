function acessar(){
    let cargo= document.getElementById("cargo").value.toLowerCase().trim()
    
    const LEITURA = "Leitura";
    const ESCRITA = "Escrita";
    const RELATORIO = "Relatorio";
    const ADMIN = "Admin";
    let permissao;

    switch(cargo) {
        case "estagiário":
        permissao= LEITURA
        break

        case "analista":
        permissao= LEITURA + ", " + ESCRITA
        break

        case "gerente":
        permissao= LEITURA + ", " + ESCRITA + ", " + RELATORIO
        break

        case "diretor":
        permissao= LEITURA + ", " + ESCRITA + ", " + RELATORIO + ", " + ADMIN
        break
        
    }
    
    document.getElementById("permissoes"). value= permissao

    if (cargo===""){
        alert("Coloque um cargo válido!")
    }
}