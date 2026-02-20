import multer from `multer`
import path from `path`
const storage = multer.diskStorage({
    destination:(req,file,cd)=>{
        cb(null, `public/images`);
    },
    filename:(req,file, cd)=>{
        cb(null,Date.now()+path.extname(file.originalname));
    }
});
export const upload = multer({
    storage:storage
});