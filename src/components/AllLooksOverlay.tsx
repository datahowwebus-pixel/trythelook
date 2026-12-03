import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { EditorialLook, getLookBundleTotal } from '../data/looks';

interface AllLooksOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  looks: EditorialLook[];
  activeIndex: number;
  onSelectLook: (index: number) => void;
}

export const AllLooksOverlay: React.FC<AllLooksOverlayProps> = ({
  isOpen,
  onClose,
  looks,
  activeIndex,
  onSelectLook,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#F3F2EE]/95 backdrop-blur-md"
        >
          <div className="flex items-center justify-between border-b border-[#E4E2DC] px-6 py-5 sm:px-10">
            <div>
              <h2 className="text-[18px] font-medium tracking-[-0.02em] text-[#141414]">
                Season 04 · All Looks
              </h2>
              <p className="text-[12px] text-[#7A7A75]">
                Select any editorial silhouette to jump straight into the 3D stage
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close all looks grid"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCDAD4] bg-white text-[#141414] transition-colors hover:bg-[#141414] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-10">
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {looks.map((look, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={look.id}
                    type="button"
                    onClick={() => {
                      onSelectLook(index);
                      onClose();
                    }}
                    className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'border-[#141414] bg-white shadow-sm'
                        : 'border-[#E4E2DC] bg-[#FAF9F7] hover:-translate-y-0.5 hover:border-[#141414]/40 hover:bg-white'
                    }`}
                  >
                    <div className="studio-cyclorama relative flex h-[300px] w-full items-center justify-center overflow-hidden">
                      <img
                        src={look.modelImage}
                        alt={look.title}
                        referrerPolicy="no-referrer"
                        className="model-blend-mask h-[90%] w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute top-3.5 left-4 font-mono text-[11px] font-medium text-[#7A7A75]">
                        {look.indexLabel}
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#ECEAE4] px-4 py-3.5">
                      <div>
                        <p className="text-[11px] text-[#8A8A84]">{look.collection}</p>
                        <h3 className="text-[14px] font-medium text-[#141414]">{look.title}</h3>
                      </div>
                      <span className="text-[13px] font-medium tabular-nums text-[#141414]">
                        ${getLookBundleTotal(look).toFixed(2)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
