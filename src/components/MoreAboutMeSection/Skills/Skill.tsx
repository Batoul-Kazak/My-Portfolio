
export default function Skill({ name, estimation, showEstimation }) {

    return (
        <div className="flex flex-col gap-2 h-\[70px]\ ">
            <h4 className="">{name}</h4>
            {showEstimation && <div className="bg-dark-400 rounded-xl flex place-content-start place-items-center w-full h-2">
                <div className={`bg-primary-500 h-full rounded-3xl `} style={{ width: `${estimation}%` }}></div>
            </div>}

            {!showEstimation && <div>
                <div className={`bg-primary-500 rounded-2xl p-3 dark:text-light-500 text-dark-500}`}>{name}</div>
            </div>
            }
        </div>
    )
}
