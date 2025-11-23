import { useState } from 'react';

export default function Calculadora() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState(null);
  const [editando, setEditando] = useState('num1');
  const [operacion, setOperacion] = useState(null);

  const agregarNumero = (numero) => {
    if (editando === 'num1') {
      setNum1(num1 + numero);
    } else {
      setNum2(num2 + numero);
    }
  };

  const seleccionarOperacion = (tipo) => {
    setOperacion(tipo);
    setEditando('num2');
  };

  const borrarTodo = () => {
    setNum1('');
    setNum2('');
    setResultado(null);
    setOperacion(null);
    setEditando('num1');
  };

  const borrarUno = () => {
    if (editando === 'num1') {
      setNum1(num1.slice(0, -1));
    } else {
      setNum2(num2.slice(0, -1));
    }
  };

  const calcular = () => {
    const n1 = Number(num1);
    const n2 = Number(num2);

    if (num1 === '' || num2 === '') {
      setResultado("Debes ingresar ambos números");
      return;
    }

    switch (operacion) {
      case 'suma':
        setResultado(n1 + n2);
        break;
      case 'resta':
        setResultado(n1 - n2);
        break;
      case 'multiplicacion':
        setResultado(n1 * n2);
        break;
      case 'division':
        if (n2 === 0) {
          setResultado("No se puede dividir entre 0");
        } else {
          setResultado(n1 / n2);
        }
        break;
      default:
        setResultado("Selecciona una operación");
        break;
    }
  };

  return (
    <>
      <h2>Calculadora</h2>

      <p>Editando: <strong>{editando === 'num1' ? 'Número 1' : 'Número 2'}</strong></p>

      <input
        type="text"
        placeholder="Número 1"
        value={num1}
        readOnly
        onClick={() => setEditando('num1')}
      />

      <input
        type="text"
        placeholder="Número 2"
        value={num2}
        readOnly
        onClick={() => setEditando('num2')}
      />

      <div style={{ marginTop: "10px" }}>
        {[1,2,3,4,5,6,7,8,9,0].map((n) => (
          <button
            key={n}
            onClick={() => agregarNumero(n)}
            style={{ width: 40, margin: 4 }}
          >
            {n}
          </button>
        ))}
      </div>

      <div style={{ marginTop: "10px" }}>
        <button onClick={() => seleccionarOperacion('suma')}>➕</button>
        <button onClick={() => seleccionarOperacion('resta')}>➖</button>
        <button onClick={() => seleccionarOperacion('multiplicacion')}>✖</button>
        <button onClick={() => seleccionarOperacion('division')}>➗</button>

        {/* Botón borrar uno */}
        <button onClick={borrarUno} style={{ marginLeft: 10 }}>⌫</button>

        {/* Botón borrar todo */}
        <button onClick={borrarTodo} style={{ marginLeft: 10 }}>C</button>

        {/* Botón igual */}
        <button onClick={calcular} style={{ marginLeft: 10 }}>=</button>
      </div>

      {resultado !== null && (
        <p style={{ marginTop: "10px" }}>
          <strong>Resultado: </strong>{resultado}
        </p>
      )}
    </>
  );
}


