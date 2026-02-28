import { Tools } from "@/types/skills";

const SingleTool = ({ tools }: { tools: Tools }) => {
  const { icon, title } = tools;

  return (
    <div className="flex flex-col items-center text-center group">
      {/* Icon Box */}
      <div className="flex items-center justify-center 
                      h-20 w-20 sm:h-24 sm:w-24 
                      rounded-xl 
                      bg-primary/10 
                      text-primary 
                      transition-all duration-300 
                      group-hover:scale-110 group-hover:bg-primary/20">
        {icon}
      </div>

      {/* Title */}
      <h3 className="mt-4 text-sm sm:text-base md:text-lg font-semibold text-black dark:text-white">
        {title}
      </h3>
    </div>
  );
};

export default SingleTool;