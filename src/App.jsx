// ==========================================
// IMPORTAR useState
// ==========================================

import { useState, useEffect } from 'react';
// ==========================================
// LOGO TEMPORAL

import logo from './assets/logo.jpeg';
// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================
export default function App() {

  // ==========================================
  // LOGIN
  // ==========================================
  const [usuario, setUsuario] = useState('');
  const [logueado, setLogueado] = useState(false);

  // ==========================================
  // EDITAR
  // ==========================================
  const [editando, setEditando] = useState(null);
  const [vista, setVista] = useState('ferias');
  const [mesActual, setMesActual] = useState(new Date().getMonth());
  const [añoActual, setAñoActual] = useState(new Date().getFullYear());
  const diasEnMes = new Date(añoActual, mesActual + 1, 0).getDate();
  const nombresMeses = [
  "Enero", "Febrero", "Marzo", "Abril",
  "Mayo", "Junio", "Julio", "Agosto",
  "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];
  // ==========================================
  // EVENTOS / FERIAS
  // ==========================================
  const [eventos, setEventos] = useState(() => {
  const datosGuardados = localStorage.getItem('eventos');
  return datosGuardados ? JSON.parse(datosGuardados) : [
    {
      feria: 'Feria del Centro',
      fecha: 'Sábado 24 de Mayo',
      ganancias: 45000,
      efectivo: 25000,
      transferencia: 20000,
      gastos: 8000,
      abonoFeria: 5000,
      totalFeria: 7000,
      abonado: false,
      personas: 'Valeria y Doris'
    },
    {
      feria: 'Paseo Artesanal',
      fecha: 'Domingo 25 de Mayo',
      ganancias: 32000,
      efectivo: 18000,
      transferencia: 14000,
      gastos: 4500,
      abonoFeria: 3000,
      totalFeria: 6000,
      abonado: true,
      personas: 'Maribel y Doris'
    }
  ];
});
// ==========================================
// GUARDAR AUTOMÁTICO EN LOCALSTORAGE
// ==========================================
useEffect(() => {
  localStorage.setItem('eventos', JSON.stringify(eventos));
}, [eventos]);
  // ==========================================
  // NUEVA FERIA
  // ==========================================
  const [nuevaFeria, setNuevaFeria] = useState({

    feria: '',

    fecha: '',

    ganancias: '',

    efectivo: '',

    transferencia: '',

    gastos: '',

    // CUANTO PAGASTE
    abonoFeria: '',

    // TOTAL FERIA
    totalFeria: '',

    abonado: false,

    personas: ''

  });



  // ==========================================
  // LOGIN
  // ==========================================
  const iniciarSesion = (nombre) => {

    setUsuario(nombre);

    setLogueado(true);

  };



  // ==========================================
  // AGREGAR FERIA
  // ==========================================
  const agregarFeria = () => {

    if (!nuevaFeria.feria) return;

    setEventos([...eventos, nuevaFeria]);

    setNuevaFeria({

      feria: '',

      fecha: '',

      ganancias: '',

      efectivo: '',

      transferencia: '',

      gastos: '',

      abonoFeria: '',

      totalFeria: '',

      abonado: false,

      personas: ''

    });

  };



  // ==========================================
  // ELIMINAR FERIA
  // ==========================================
  const eliminarFeria = (index) => {

    setEventos(
      eventos.filter((_, i) => i !== index)
    );

  };



  // ==========================================
  // EDITAR FERIA
  // ==========================================
  const editarFeria = (index, campo, valor) => {

    const nuevosEventos = [...eventos];

    nuevosEventos[index][campo] = valor;

    setEventos(nuevosEventos);

  };



  // ==========================================
  // PANTALLA LOGIN
  // ==========================================
  if (!logueado) {

    return (

      <div className="min-h-screen bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center p-6">

        <div className="bg-white rounded-[40px] shadow-2xl p-8 w-full max-w-md text-center">

          {/* LOGO */}
          <img
            src={logo}
            alt="logo"
            className="w-36 h-36 mx-auto rounded-full border-4 border-pink-200 mb-6"
          />

          {/* TITULO */}
          <h1 className="text-5xl font-black text-pink-600">
            ESTILO CHIC SJ
          </h1>

          <p className="text-gray-500 mt-3 mb-8">
            Panel privado del emprendimiento
          </p>

          {/* BOTONES */}
          <div className="space-y-4">

            {/* VALERIA */}
            <button
              onClick={() => iniciarSesion('Valeria')}
              className="w-full bg-pink-500 hover:bg-pink-600 transition text-white py-4 rounded-3xl font-bold"
            >
              Entrar como Valeria
            </button>

            {/* DORIS */}
            <button
              onClick={() => iniciarSesion('Doris')}
              className="w-full bg-pink-100 hover:bg-pink-200 transition text-pink-700 py-4 rounded-3xl font-bold"
            >
              Entrar como Doris
            </button>

            {/* MARIBEL */}
            <button
              onClick={() => iniciarSesion('Maribel')}
              className="w-full bg-pink-100 hover:bg-pink-200 transition text-pink-700 py-4 rounded-3xl font-bold"
            >
              Entrar como Maribel
            </button>

          </div>

        </div>

      </div>

    );

  }



  // ==========================================
  // APP PRINCIPAL
  // ==========================================
  return (

    <div className="min-h-screen bg-pink-50 p-6">

      <div className="max-w-7xl mx-auto">

        {/* ==========================================
            HEADER
        ========================================== */}
        <div className="bg-white rounded-[40px] shadow-xl p-6 mb-8 flex justify-between items-center">

          <div className="flex items-center gap-5">

            {/* LOGO */}
            <img
              src={logo}
              alt="logo"
              className="w-24 h-24 rounded-full border-4 border-pink-200"
            />

            <div>

              {/* TITULO */}
              <h1 className="text-5xl font-black text-pink-600">
                ESTILO CHIC SJ
              </h1>

              {/* USUARIO */}
              <p className="text-gray-500 mt-2">
                Bienvenida {usuario}
              </p>

            </div>

          </div>
<div className="flex gap-3">
  <button
  onClick={() => setVista('ferias')}
  className={`px-4 py-2 rounded-xl font-bold ${
    vista === 'ferias'
      ? 'bg-pink-500 text-white'
      : 'bg-pink-100 text-pink-700'
  }`}
>
  Ferias
</button>

<button
  onClick={() => setVista('calendario')}
  className={`px-4 py-2 rounded-xl font-bold ${
    vista === 'calendario'
      ? 'bg-pink-500 text-white'
      : 'bg-pink-100 text-pink-700'
  }`}
>
  Calendario
</button>
  

</div>
          {/* SALIR */}
          <button
            onClick={() => setLogueado(false)}
            className="bg-pink-500 text-white px-5 py-3 rounded-2xl"
          >
            Salir
          </button>

        </div>



        {/* ==========================================
            RESUMEN
        ========================================== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

          {/* FERIAS */}
          <div className="bg-white rounded-[35px] p-6 shadow-xl">

            <p className="text-gray-400">
              Ferias del mes
            </p>

            <h2 className="text-5xl font-black text-pink-600 mt-3">
              {eventos.length}
            </h2>

          </div>



          {/* GANANCIAS */}
          <div className="bg-white rounded-[35px] p-6 shadow-xl">

            <p className="text-gray-400">
              Ganancias Totales
            </p>

            <h2 className="text-5xl font-black text-pink-600 mt-3">

              $

              {eventos.reduce(
                (acc, e) => acc + Number(e.ganancias),
                0
              )}

            </h2>

          </div>



          {/* ORGANIZADORA */}
          <div className="bg-white rounded-[35px] p-6 shadow-xl">

            <p className="text-gray-400">
              Organizadora
            </p>

            <h2 className="text-5xl font-black text-pink-600 mt-3">
              Valeria
            </h2>

          </div>

        </div>

      {/* VISTA CALENDARIO MENSUAL */}
        {vista === 'calendario' && (
          <div className="bg-white rounded-[40px] shadow-xl p-6 mb-8">

            {/* ========================= */}
            {/* HEADER MES */}
            {/* ========================= */}
            <div className="flex justify-between items-center mb-6">
            <button
            onClick={() => {
              setMesActual(prev => {
                if (prev === 0) {
                  setAñoActual(a => a - 1);
                  return 11;
                }
                return prev - 1;
              });
            }}
            className="px-4 py-2 bg-pink-100 rounded-xl font-bold"
          >
            ◀
          </button>

          <h2 className="text-3xl font-black text-pink-600">
            {nombresMeses[mesActual]} {añoActual}
        </h2>
          
          <button
            onClick={() => {
              setMesActual(prev => {
                if (prev === 11) {
                  setAñoActual(a => a + 1);
                  return 0;
                }
                return prev + 1;
              });
            }}
            className="px-4 py-2 bg-pink-100 rounded-xl font-bold"
          >
            ▶
          </button>
              
            </div>

            {/* ========================= */}
            {/* CABECERA DÍAS */}
            {/* ========================= */}
            <div className="grid grid-cols-7 text-center font-bold text-pink-600 mb-3">
              <div>Lunes</div>
              <div>Martes</div>
              <div>Miércoles</div>
              <div>Jueves</div>
              <div>Viernes</div>
              <div>Sábado</div>
              <div>Domingo</div>
            </div>

            {/* ========================= */}
            {/* CUADRÍCULA */}
            {/* ========================= */}
            <div className="grid grid-cols-7 gap-2">

              {/* DÍAS VACÍOS INICIALES (ajustado al mes real) */}
              {Array.from({
                length: new Date(añoActual, mesActual, 1).getDay()
              }).map((_, i) => (
                <div key={"empty-" + i} className="h-28"></div>
              ))}

              {/* DÍAS DEL MES */}
              {Array.from({
                length: new Date(añoActual, mesActual + 1, 0).getDate()
              }).map((_, dia) => (

                <div
                  key={dia}
                  className="h-28 border border-pink-100 rounded-xl p-2 bg-pink-50 overflow-hidden"
                >

                  {/* NÚMERO DÍA */}
                  <p className="text-xs font-bold text-pink-600">
                    {dia + 1}
                  </p>

                  {/* EVENTOS DEL DÍA */}
                  <div className="mt-1 space-y-1">
                    {eventos.map((evento, index) => {

                      const fecha = new Date(evento.fecha );

                      const diaFeria = fecha.getDate();
                      const mesFeria = fecha.getMonth();
                      const añoFeria = fecha.getFullYear();

                    if (mesFeria !== mesActual) return null;
                    if (añoFeria !== añoActual) return null;
                    if (diaFeria !== dia + 1) return null;
                      return (
                        <div
                          key={index}
                          className="text-[10px] bg-pink-200 text-pink-700 rounded px-1 truncate"
                        >
                          {evento.feria}
                        </div>
                      );
                    })}
                  </div>

                </div>
              ))}

            </div>

          </div>
        )}

        {/* ==========================================
            PANEL FERIAS
        ========================================== */}
        <div className="bg-white rounded-[40px] shadow-xl p-6">
        
          {/* TITULO */}
          <div className="flex justify-between items-center mb-8">

            <div>

              <h2 className="text-4xl font-black text-pink-600">
                Calendario de Ferias
              </h2>

              <p className="text-gray-400 mt-2">
                Organización del emprendimiento
              </p>
              
            </div>
           
            {/* SOLO VALERIA */}
            {usuario === 'Valeria' && (

              <div className="bg-pink-100 text-pink-700 px-5 py-3 rounded-2xl font-bold">
                Administradora Principal
              </div>

            )}

          </div>



          {/* ==========================================
              FORMULARIO
          ========================================== */}
          {usuario === 'Valeria' && (

            <div className="bg-pink-50 rounded-[30px] p-6 mb-8 border border-pink-100">

              <h3 className="text-2xl font-black text-pink-600 mb-5">
                Agregar Nueva Feria
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {/* FERIA */}
                <input
                  type="text"
                  placeholder="Nombre de feria"
                  value={nuevaFeria.feria}
                  onChange={(e) =>
                    setNuevaFeria({
                      ...nuevaFeria,
                      feria: e.target.value
                    })
                  }
                  className="border border-pink-200 rounded-2xl p-4 outline-none"
                />

             {/* FECHA */}
             <input
                type="date"
                value={nuevaFeria.fecha}
                onChange={(e) =>
                  setNuevaFeria({
                    ...nuevaFeria,
                    fecha: e.target.value
                  })
                }
                className="border border-pink-200 rounded-2xl p-4 outline-none"
              />

                {/* GANANCIAS */}
                <input
                  type="number"
                  placeholder="Ganancias"
                  value={nuevaFeria.ganancias}
                  onChange={(e) =>
                    setNuevaFeria({
                      ...nuevaFeria,
                      ganancias: e.target.value
                    })
                  }
                  className="border border-pink-200 rounded-2xl p-4 outline-none"
                />

                {/* EFECTIVO */}
                <input
                  type="number"
                  placeholder="Efectivo"
                  value={nuevaFeria.efectivo}
                  onChange={(e) =>
                    setNuevaFeria({
                      ...nuevaFeria,
                      efectivo: e.target.value
                    })
                  }
                  className="border border-pink-200 rounded-2xl p-4 outline-none"
                />

                {/* TRANSFERENCIA */}
                <input
                  type="number"
                  placeholder="Transferencia"
                  value={nuevaFeria.transferencia}
                  onChange={(e) =>
                    setNuevaFeria({
                      ...nuevaFeria,
                      transferencia: e.target.value
                    })
                  }
                  className="border border-pink-200 rounded-2xl p-4 outline-none"
                />

                {/* GASTOS */}
                <input
                  type="number"
                  placeholder="Gastos"
                  value={nuevaFeria.gastos}
                  onChange={(e) =>
                    setNuevaFeria({
                      ...nuevaFeria,
                      gastos: e.target.value
                    })
                  }
                  className="border border-pink-200 rounded-2xl p-4 outline-none"
                />

                {/* PAGASTE */}
                <input
                  type="number"
                  placeholder="Cuánto pagaste"
                  value={nuevaFeria.abonoFeria}
                  onChange={(e) =>
                    setNuevaFeria({
                      ...nuevaFeria,
                      abonoFeria: e.target.value
                    })
                  }
                  className="border border-pink-200 rounded-2xl p-4 outline-none"
                />

                {/* TOTAL FERIA */}
                <input
                  type="number"
                  placeholder="Costo Total Feria"
                  value={nuevaFeria.totalFeria}
                  onChange={(e) =>
                    setNuevaFeria({
                      ...nuevaFeria,
                      totalFeria: e.target.value
                    })
                  }
                  className="border border-pink-200 rounded-2xl p-4 outline-none"
                />

                {/* PERSONAS */}
                <input
                  type="text"
                  placeholder="Quiénes van"
                  value={nuevaFeria.personas}
                  onChange={(e) =>
                    setNuevaFeria({
                      ...nuevaFeria,
                      personas: e.target.value
                    })
                  }
                  className="border border-pink-200 rounded-2xl p-4 outline-none md:col-span-2"
                />

              </div>



              {/* CHECKBOX */}
              <div className="flex items-center gap-3 mt-4">

                <input
                  type="checkbox"
                  checked={nuevaFeria.abonado}
                  onChange={(e) =>
                    setNuevaFeria({
                      ...nuevaFeria,
                      abonado: e.target.checked
                    })
                  }
                />

                <p className="font-bold text-pink-600">
                  Feria abonada
                </p>

              </div>



              {/* BOTON */}
              <button
                onClick={agregarFeria}
                className="mt-5 bg-pink-500 hover:bg-pink-600 transition text-white px-6 py-4 rounded-3xl font-bold"
              >
                Guardar Feria
              </button>

            </div>

          )}



          {/* ==========================================
              LISTA FERIAS
          ========================================== */}
          <div className="space-y-5">

            {eventos.map((evento, index) => (

              <div
                key={index}
                className="bg-pink-50 rounded-[30px] p-6 border border-pink-100"
              >

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">

                  {/* INFO */}
                  <div>

                    {/* FECHA */}
                    {editando === index ? (

                      <input
                        type="text"
                        value={evento.fecha}
                        onChange={(e) =>
                          editarFeria(index, 'fecha', e.target.value)
                        }
                        className="border border-pink-200 rounded-xl p-2 mb-2 outline-none"
                      />

                    ) : (

                      <p className="text-pink-500 font-semibold mb-2">
                        {evento.fecha}
                      </p>

                    )}

                    {/* FERIA */}
                    {editando === index ? (

                      <input
                        type="text"
                        value={evento.feria}
                        onChange={(e) =>
                          editarFeria(index, 'feria', e.target.value)
                        }
                        className="border border-pink-200 rounded-xl p-2 outline-none"
                      />

                    ) : (

                      <h3 className="text-3xl font-black text-gray-800">
                        {evento.feria}
                      </h3>

                    )}

                  </div>



                  {/* PERSONAS */}
                  <div>

                    <p className="text-gray-400">
                      Asisten
                    </p>

                    {editando === index ? (

                      <input
                        type="text"
                        value={evento.personas}
                        onChange={(e) =>
                          editarFeria(index, 'personas', e.target.value)
                        }
                        className="border border-pink-200 rounded-xl p-2 outline-none"
                      />

                    ) : (

                      <p className="font-bold text-lg mt-1">
                        {evento.personas}
                      </p>

                    )}

                  </div>



                  {/* GANANCIAS */}
                  <div>

                    <p className="text-gray-400">
                      Ganancias
                    </p>

                    {editando === index ? (

                      <input
                        type="number"
                        value={evento.ganancias}
                        onChange={(e) =>
                          editarFeria(index, 'ganancias', e.target.value)
                        }
                        className="border border-pink-200 rounded-xl p-2 outline-none"
                      />

                    ) : (

                      <>
                        <p className="font-black text-2xl text-pink-600 mt-1">
                          ${evento.ganancias}
                        </p>

                        <p className="text-emerald-500 font-bold mt-2">
                          Efectivo: ${evento.efectivo}
                        </p>

                        <p className="text-blue-500 font-bold mt-1">
                          Transferencia: ${evento.transferencia}
                        </p>
                      </>

                    )}

                  </div>



                 {/* SOLO VALERIA */}
{usuario === 'Valeria' && (

  <div>

    <p className="text-gray-400">
      Pago Feria
    </p>

    {/* ABONO EDITABLE */}
    {editando === index ? (

      <input
        type="number"
        value={evento.abonoFeria}
        onChange={(e) =>
          editarFeria(index, 'abonoFeria', e.target.value)
        }
        className="border border-pink-200 rounded-xl p-2 outline-none mt-1"
      />

    ) : (

      <p className="font-black text-xl text-amber-500 mt-1">
        ${evento.abonoFeria}
      </p>

    )}

    <p className="text-sm text-gray-500 mt-1">
      Total: ${evento.totalFeria}
    </p>

    <p className="text-sm font-semibold text-rose-500 mt-1">
      Falta pagar: $
      {Number(evento.totalFeria) - Number(evento.abonoFeria)}
    </p>
    {/* ESTADO ABONADO / PENDIENTE EDITABLE */}
<div className="mt-2">
  
  {editando === index ? (

    <select
      value={evento.abonado}
      onChange={(e) =>
        editarFeria(index, 'abonado', e.target.value === "true")
      }
      className="border border-pink-200 rounded-xl p-2 outline-none"
    >
      <option value="true">Abonado</option>
      <option value="false">Pendiente</option>
    </select>

  ) : (

    <div
      className={`mt-2 px-3 py-1 rounded-full text-sm font-bold w-fit ${
        evento.abonado
          ? 'bg-emerald-100 text-emerald-600'
          : 'bg-rose-100 text-rose-500'
      }`}
    >
      {evento.abonado ? 'Abonado' : 'Pendiente'}
    </div>

  )}

</div>
    

  </div>

)}

                  {/* GASTOS */}
                  <div>

                    <p className="text-gray-400">
                      Gastos
                    </p>

                    {editando === index ? (

                      <input
                        type="number"
                        value={evento.gastos}
                        onChange={(e) =>
                          editarFeria(index, 'gastos', e.target.value)
                        }
                        className="border border-pink-200 rounded-xl p-2 outline-none"
                      />

                    ) : (

                      <p className="font-black text-2xl text-rose-400 mt-1">
                        ${evento.gastos}
                      </p>

                    )}

                  </div>

                </div>



                {/* BOTONES */}
                {usuario === 'Valeria' && (

                  <div className="mt-5 flex gap-3">

                    {/* EDITAR */}
                    <button
                      onClick={() =>
                        setEditando(
                          editando === index ? null : index
                        )
                      }
                      className="bg-pink-500 hover:bg-pink-600 transition text-white px-5 py-3 rounded-2xl font-semibold"
                    >
                      {editando === index
                        ? 'Guardar'
                        : 'Editar'}
                    </button>

                    {/* ELIMINAR */}
                    <button
                      onClick={() => eliminarFeria(index)}
                      className="bg-rose-100 hover:bg-rose-200 transition text-rose-500 px-5 py-3 rounded-2xl font-semibold"
                    >
                      Eliminar
                    </button>

                  </div>

                )}

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>

  );

} 
