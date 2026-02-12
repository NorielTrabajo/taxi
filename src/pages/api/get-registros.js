import db from '../../utils/db';

export async function get(req, res) {
  try {
    const query = `SELECT * FROM registros`;
    const registros = db.prepare(query).all();

    res.status(200).json({ success: true, data: registros });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error al obtener los registros', error });
  }
}