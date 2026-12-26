const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const servicePath = name => '/services/' + slug(name) + '/';
export const projectPath = name => '/projects/' + slug(name) + '/';
