import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import CVDocument from './CVDocument.jsx';

export default function CVViewer() {
  const { id } = useParams();
  const [cv, setCv] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchTargetCV = async () => {
      try {
        setLoading(true);
        const jsonModules = import.meta.glob('../cv_jsons/*.json');
        const targetPath = `../cv_jsons/${id}.json`;

        if (jsonModules[targetPath]) {
          const importedModule = await jsonModules[targetPath]();
          setCv(importedModule.default || importedModule);
        } else {
          console.error(`File path target not found: ${targetPath}`);
          setCv(null);
        }
      } catch (error) {
        console.error("Critical error pulling target structural layout data:", error);
        setCv(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchTargetCV();
  }, [id]);

  if (loading) {
    return (
      <div className="bg-background min-h-screen flex items-center justify-center text-[--emerald] font-mono text-sm tracking-widest">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[--emerald] animate-pulse"></div>
          [SYS_LOG]: Resolving target CV matrix parameters...
        </div>
      </div>
    );
  }

  if (!cv) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center space-y-4 text-foreground font-sans">
        <p className="text-sm font-semibold text-muted-foreground font-mono">
          [ERROR_404]: Requested profile matrix could not be resolved.
        </p>
        <Link
          to="/cvs"
          className="text-[--emerald] font-bold hover:underline text-xs tracking-wider uppercase"
        >
          ← Return to Collection
        </Link>
      </div>
    );
  }

  return <CVDocument cv={cv} />;
}
