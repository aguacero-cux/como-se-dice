/* textos.js — bienvenida, guía, actividades y avisos. Se edita sin tocar el juego. */
const ACTIVIDADES = [
  { id: 'presenta', n: 'Deja que tu mascota te presente', d: 'Le enseñas de 3 a 6 frases y te presenta ante el grupo.', t: '30 minutos',
    pasos: ['Cada quien escribe las frases con ayuda de alguien que hable la lengua.', 'La mascota habla de ti: se dice «se llama», no «me llamo». Revisen juntos qué cambia.', 'Pasen a presentar. El grupo escucha, lee y luego saluda.'] },
  { id: 'engrupo', n: 'Enséñale en grupo', d: 'Aprende con palabras de todo el equipo o de tus amigos.', t: '20 a 40 minutos',
    pasos: ['Con una sola pantalla: los equipos se turnan para responder.', 'Con varios teléfonos: cada quien copia su lista y se la pasa a un amigo.', 'Si hay dos formas de decir algo, se anotan las dos. Pregunten quién dice cada una y de dónde es.'] },
  { id: 'buscar', n: 'Buscar las palabras', g: 'Investiguemos juntos', d: 'Una tarea de 3, 5 o 10 palabras para preguntar en casa.', t: '10 minutos en clase y varios días en casa',
    pasos: ['Quien enseña escribe las palabras de la tarea. Hay sugerencias, pero son opcionales: qué se está olvidando cambia en cada comunidad.', 'Con varios teléfonos, copien la tarea y mándenla. Cada quien la pega en Encargos, en «Tengo una tarea de clase».', 'Pregunten a sus familiares o a personas mayores.', 'De regreso, comparen lo que encontraron y quién se los contó.'] },
  { id: 'significa', n: '¿Qué significa?', g: 'Investiguemos juntos', d: 'Explican una palabra usando solo la lengua, y el grupo adivina.', t: '20 a 30 minutos',
    pasos: ['Escojan una palabra que ya conozcan.', 'Descríbanla sin español: cómo es, para qué sirve, dónde está.', 'Lean la descripción en voz alta y que el grupo adivine cuál es.'] },
  { id: 'recado', n: 'Tomemos un recado', g: 'Investiguemos juntos', d: 'Le dictas un recado a tu mascota y ella te lo recuerda.', t: '15 a 20 minutos',
    pasos: ['Escojan el recado: ir a un lugar, comprar algo o dormir temprano.', 'Díctenlo en la lengua, en frases cortas.', 'Den el recado de verdad en casa, y márquenlo cuando lo hayan dado.'] }
];
// Frases para presentar a alguien. {n} es el nombre de quien juega, {a} es «amigo» o «amiga», {l} es la comunidad
const PRESENTA = [['Saluda a todos', 'Buenos días a todos'], ['Di quién es', 'Les presento a mi {a}'], ['Su nombre', 'Se llama {n}'], ['De dónde es', 'Es de {l}'], ['Con quién vive', 'Vive con su familia'], ['Qué le gusta', 'Le gusta jugar']];
const RECADOS = [
  { id: 'ir', n: 'Ir a un lugar', c: ['¿A quién le avisas?', '¿A dónde van a ir?', '¿Cuándo regresan?'] },
  { id: 'comprar', n: 'Comprar cosas', c: ['¿A quién se lo encargas?', '¿Qué hay que comprar?', '¿Cuánto o cuántos?'] },
  { id: 'dormir', n: 'Dormir temprano', c: ['¿Para quién es?', '¿Qué tiene que hacer?', '¿Por qué?'] },
  { id: 'otro', n: 'Otro recado', c: ['¿Para quién es?', '¿Qué hay que decirle?', '¿Cuándo?'] }
];
const BIENVENIDA = { t: '¡Tienes un nuevo amigo!', l: 'Puede hablar contigo. ¡Enséñale tu lengua!', p: [
  ['habla', 'Te va a preguntar cómo se dicen las cosas. Si no sabes, investígalo y vuelve.'],
  ['elote', 'Dale de comer, juega con él y enséñale palabras. Así crece.'],
  ['corazon', 'Si pasan días sin verse, te extraña y se pone triste. Se le quita en cuanto vuelves.']] };
const GUIA = [
  ['Cómo se juega', ['Escoge a tu mascota, ponle nombre y dile qué lengua le vas a enseñar.', 'Toca Enseñar para responder lo que pregunta. También puedes enseñarle palabras que tú escojas.', 'Lo que aprende lo usa: empieza hablando español y poco a poco habla tu lengua.', 'Crece cuando sabe 10 palabras, y otra vez cuando sabe 30.']],
  ['Si no sabes una palabra', ['Toca «No la sé, la voy a investigar». Se guarda en Encargos.', 'Pregunta en tu casa, pide que te la repitan y escríbela como la oyes.', 'Si dos personas la dicen distinto, las dos sirven. Anota la otra forma.']],
  ['Cómo se siente', ['Come, juega y tiene curiosidad por aprender. De noche duerme.', 'Si pasan días sin verse, se pone triste. No se enferma ni se muere, y nunca se enoja porque no sepas una palabra.']],
  ['Para quien enseña', ['En Mascota se cambia entre cuidado individual y cuidar en clase. En clase aparecen las actividades, y el hambre y la tristeza avanzan diez veces más lento, para que aguante el fin de semana. Después de unas vacaciones va a estar triste y hambrienta, pero se recupera.', 'Las actividades están pensadas para hacerse con una persona adulta que guíe.', 'El juego no corrige: guarda lo que se escribe. Revisar es opcional y se hace en la pantalla del grupo, con «Así se dice» o «Preguntar otra vez».', 'Antes de empezar, prendan en Mascota las letras especiales que use su lengua.', 'Se puede cargar un diccionario en .csv para comparar después de escribir.']]
];
const AUTOR = { n: 'Diego Mendoza Hernández', u: 'aguacero-cux', r: 'https://github.com/aguacero-cux/como-se-dice' };
const ACERCA = [
  ['Es un demo', ['Esta es una versión de prueba. Puede tener errores y va a cambiar.']],
  ['Privacidad', ['El juego no recaba datos. No pide cuenta, correo ni ubicación, no usa cookies ni estadísticas, y no manda a nadie lo que escribes.', 'Tu nombre es opcional y puede ser un apodo. Solo lo ve quien use este dispositivo, o quien reciba lo que tú decidas copiar y mandar.', 'El servicio que aloja la página, como GitHub, puede registrar la dirección IP de cada visita por seguridad. El juego no tiene acceso a eso.']],
  ['Cómo se guarda', ['Tus palabras y avances se guardan solo en el navegador de este dispositivo.', 'Si borras los datos del navegador o cambias de teléfono, se pierden. En Mascota puedes descargar un respaldo y recuperarlo después.', 'En iPhone y iPad, Safari puede borrar lo guardado si pasas unos 7 días sin entrar. No pasa si agregas el juego a la pantalla de inicio y juegas desde ahí.', 'En un equipo compartido, quien lo use puede ver lo guardado. En Mascota, «Empezar de cero» borra todo: mascota, palabras, listas del grupo y diccionario.']],
  ['Licencia', ['El juego es software libre con licencia MIT: se puede usar, copiar, cambiar y compartir si se conserva el aviso de la licencia. Se ofrece tal como está, sin garantía.', 'Las palabras que escribes no son parte del juego ni de su licencia. Son tuyas y de tu comunidad.']],
  ['Créditos', ['Gato: Pixel Grove (goemon-labs.github.io/pixel-grove), CC0. Letra del texto: basada en Andika, de SIL International. Letra de los títulos: Jersey 15, de Soft Type Project. Ambas con licencia SIL Open Font License 1.1.', 'Los sonidos y la música de bienvenida se generan en el propio juego, sin grabaciones ni bibliotecas de otros. La música es una pieza original.']]
];
