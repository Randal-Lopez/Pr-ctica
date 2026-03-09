class CuentaBancaria {
    protected titular: string;
    protected saldo: number;

    constructor(titular: string, saldo: number) {
        this.titular = titular;
        this.saldo = saldo;
    }

    depositar(monto: number): void {
        if (monto > 0) {
            this.saldo += monto;
        } else {
            console.log("Monto inválido");
        }
    }

    retirar(monto: number): void {
        if (monto > 0 && this.saldo - monto >= 0) {
            this.saldo -= monto;
        } else {
            console.log("No se puede retirar ese monto");
        }
    }
}

class CuentaAhorro extends CuentaBancaria {}

class CuentaCorriente extends CuentaBancaria {}
///////////////////
class Persona {
    protected nombre: string;
    protected edad: number;

    constructor(nombre: string, edad: number) {
        if (edad <= 0) {
            throw new Error("La edad debe ser mayor a 0");
        }

        this.nombre = nombre;
        this.edad = edad;
    }
}

class Estudiante extends Persona {
    mostrarRol(): void {
        console.log("Soy estudiante");
    }
}

class Docente extends Persona {
    mostrarRol(): void {
        console.log("Soy docente");
    }
}
/////////////

class Producto {
    protected nombre: string;
    protected precio: number;

    constructor(nombre: string, precio: number) {
        if (precio <= 0) {
            throw new Error("El precio debe ser mayor que 0");
        }

        this.nombre = nombre;
        this.precio = precio;
    }

    calcularPrecioFinal(): number {
        return this.precio;
    }
}

class ProductoDigital extends Producto {
    calcularPrecioFinal(): number {
        return this.precio;
    }
}

class ProductoFisico extends Producto {
    calcularPrecioFinal(): number {
        return this.precio * 1.10; // 10% recargo
    }
}
////////////////////////


class Figura {
    calcularArea(): number {
        return 0;
    }
}

class Rectangulo extends Figura {
    private base: number;
    private altura: number;

    constructor(base: number, altura: number) {
        super();

        if (base <= 0 || altura <= 0) {
            throw new Error("Dimensiones inválidas");
        }

        this.base = base;
        this.altura = altura;
    }

    calcularArea(): number {
        return this.base * this.altura;
    }
}

class Circulo extends Figura {
    private radio: number;

    constructor(radio: number) {
        super();

        if (radio <= 0) {
            throw new Error("Radio inválido");
        }

        this.radio = radio;
    }

    calcularArea(): number {
        return Math.PI * this.radio * this.radio;
    }
}