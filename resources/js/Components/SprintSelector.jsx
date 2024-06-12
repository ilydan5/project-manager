import React from "react";
import SelectInput from "@/Components/SelectInput";
import InputLabel from "@/Components/InputLabel";


const SprintSelector = ({ sprints, onSprintSelect }) => {
    
    return (
    <div>
        <InputLabel htmlFor="project_sprint_id" value="Спринт" />

        <SelectInput
            name="sprint_id"
            id="project_sprint_id"
            className="mt-1 block w-full"
            // value={data.project_id}
            onChange={(e) => onSprintSelect('sprint_id', e.target.value)}
        >
            <option value="">Выберите спринт</option>
            {sprints.data.map((sprint) => (
            <option value={sprint.id} key={sprint.id}>
                {sprint.name}
            </option>
            ))}
        </SelectInput>
    </div>
  );
};

export default SprintSelector;