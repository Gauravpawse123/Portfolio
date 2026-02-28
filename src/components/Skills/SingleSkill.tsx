import { Skills } from "@/types/skills";

const SingleSkill = ({ skills }: { skills: Skills }) => {
  const { icon, title } = skills;

  return (
    <div className="group flex flex-col items-center text-center">
      {/* Icon Box */}
      <div
        className="flex h-20 w-20 
                      items-center justify-center rounded-xl bg-primary/10 
                      text-primary 
                      transition-all 
                      duration-300 
                      group-hover:scale-110 group-hover:bg-primary/20 
                      sm:h-24 sm:w-24"
      >
        {icon}
      </div>

      {/* Title */}
      <h3 className="mt-4 text-sm font-semibold text-black dark:text-white sm:text-base md:text-lg">
        {title}
      </h3>
    </div>
  );
};

export default SingleSkill;
