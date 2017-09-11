/**
* Class RoleCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.RoleCreateEditView = Backbone.View.extend({
        el: '#programs-content',
        templateMultiSelect: _.template( ($('#multiselect-tpl').html() || '') ),
        events: {
            'submit #form-role': 'addRole'
        },
        parameters: {
            'role': ''
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // references
            this.$wrapperCourseUsers = this.$('#wrapper-render-users');

            // Collection permissions
            this.modulePermissionsList = new app.ModulePermissionsList();

            // Events Listener
            this.listenTo( this.model, 'change:id', this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
            this.listenTo( this.modulePermissionsList, 'reset', this.loadPermissions );
        },

        /*
        * Render View Element
        */
        render: function() {
            this.referenceViews();
            this.$multipleSelect = this.$('#multiple-select');

            if(this.$('li[role="permissions"]').hasClass('active')){
                this.modulePermissionsList.fetch( {data: {role: this.model.get('id')}, reset: true} );
            }
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if(typeof window.initComponent.multiselectTrigger == 'function' ){
                window.initComponent.multiselectTrigger();
            }
        },

        loadPermissions: function () {
            var attributes = {};
            attributes.role = this.model.get('id');
            attributes.permissions = this.modulePermissionsList.toJSON();
            this.$multipleSelect.html( this.templateMultiSelect( attributes ) );
            this.ready();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            var userRolListView = new app.UserRoleListView({
                el: this.$wrapperCourseUsers,
    			model: this.model,
                collection: this.collection,
    			parameters: _.extend(this.parameters, {
    				template: 'templateUserRole'
    			})
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * Add new role
        */
        addRole: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );
            this.model.save( data, {wait: true, patch:true} );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);
                    app.AppRouter.navigate( Route.route('rol.edit',{rol: this.model.get('id')}) );
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        }
    });
})(jQuery, this, this.document);
