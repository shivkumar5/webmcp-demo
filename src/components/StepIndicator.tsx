

export function StepIndicator({ active }: { active: number }) {
    return (
        <div className="step-indicator" role="progressbar" aria-valuenow={ active } aria-valuemin={ 1 } aria-valuemax={ 3 }>
            <div className={ `step ${ active >= 1 ? 'active' : '' }` } />
            <div className={ `step ${ active >= 2 ? 'active' : '' }` } />
            <div className={ `step ${ active >= 3 ? 'active' : '' }` } />
        </div>
    );
}
