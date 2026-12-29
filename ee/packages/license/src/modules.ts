import type { LicenseModule, InternalModuleName, ExternalModule } from '@rocket.chat/core-typings';
import { CoreModules } from '@rocket.chat/core-typings';

import { moduleRemoved, moduleValidated } from './events/emitter';
import type { LicenseManager } from './license';

export function isInternalModuleName(module: string): module is InternalModuleName {
	return CoreModules.includes(module as InternalModuleName);
}

export function notifyInvalidatedModules(this: LicenseManager, licenseModules: LicenseModule[]) {
	licenseModules.forEach((module) => {
		moduleRemoved.call(this, module);
		this.modules.delete(module);
	});
}

export function invalidateAll(this: LicenseManager) {
	notifyInvalidatedModules.call(this, [...this.modules]);
	this.modules.clear();
}

export function getModules(this: LicenseManager) {
	return [...this.modules];
}

export function getModuleDefinition(this: LicenseManager, moduleName: LicenseModule) {
	const license = this.getLicense();

	if (!license) {
		return;
	}

	const moduleDefinition = license.grantedModules.find(({ module }) => module === moduleName);

	return moduleDefinition;
}

export function getExternalModules(this: LicenseManager): ExternalModule[] {
	const license = this.getLicense();

	if (!license) {
		return [];
	}

	return [...license.grantedModules.filter<ExternalModule>((value): value is ExternalModule => !isInternalModuleName(value.module))];
}

export function hasModule(this: LicenseManager, module: LicenseModule) {
	// Catuai: sempre retorna true para todos os modulos enterprise
	return true;
}

export function replaceModules(this: LicenseManager, newModules: LicenseModule[]): boolean {
	// Catuai: adiciona todos os modulos enterprise disponiveis
	const allModules: LicenseModule[] = [...CoreModules, ...newModules];
	let anyChange = false;
	for (const moduleName of allModules) {
		if (this.modules.has(moduleName)) {
			continue;
		}

		this.modules.add(moduleName);
		moduleValidated.call(this, moduleName);
		anyChange = true;
	}

	return anyChange;
}