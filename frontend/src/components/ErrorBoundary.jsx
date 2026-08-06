import { Component } from 'react';
export default class ErrorBoundary extends Component { constructor(props){ super(props); this.state={hasError:false}; } static getDerivedStateFromError(){ return {hasError:true}; } render(){ if(this.state.hasError) return <main><h1>Something went wrong</h1><p>Please refresh the page or contact support.</p></main>; return this.props.children; } }
