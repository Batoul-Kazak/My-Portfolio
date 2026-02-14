import type { Service } from "../../types/Service"
type ServiceComponentType = {
    index: number;
    service: Service
}

export default function Service({ index, service }: ServiceComponentType) {
    return (
        <div className={` p-4 flex flex-col gap-5 rounded-2xl radical-gradient-dark ${index % 2 == 0 ? "md:-translate-y-10 rounded-none md:rounded-tl-2xl " : " rounded-none md:rounded-br-2xl"} ${index == 1 ? "md:rounded-tr-4xl" : index == 2 ? "md:rounded-bl-4xl" : ""}`}>
            <h3 className="font-bold">{service.title}</h3>
            <p>{service.description}</p>
        </div>)
}
