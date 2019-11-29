/**
 * Class FormGroup extends of Backbone View
 * @author TuProyecto || Desarrollador : @backend01
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {
    app.FormGroup = Backbone.View.extend({
        templateGroup: _.template( $('#container-group-tpl').html() || ''),
        templateActionsGroups: _.template( $('#actions-question-tpl').html() || ''),
        events: {
            'click .edit-group': 'onEditGroup',
        },
        parameters: {
            //
        },

        /**
         * Constructor Method
         */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender', 'addOne');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Instance of Models

            this.formQuestionGroupModel = new app.FormQuestionGroupModel();

            // Instance of Collections

            this.formQuestionGroup = new app.FormQuestionGroupsList();

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );

        },

        /*
             * Render View Element
            */
        render: function() {
            var attributes = {};
            _.extend(attributes, this.parameters.grupos);
            attributes.editable = true;

            this.$el.html( this.templateGroup( attributes ) );

            return this;
        },

        /**
         * Fires before of run render function
         */
        beforeRender: function () {
            //
        },

        afterRender: function () {
            this.ready();
        },

        /**
         * fires libraries js
         */
        ready: function () {
            var _this = this;

            if( typeof window.initComponent.colorpickerTrigger == 'function' ){
                window.initComponent.colorpickerTrigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            // input mask
            this.$(":input").inputmask();
        },

        addOne: function(model) {
           var attributes = model.toJSON();
           attributes.editable = true;

           this.$el.find('#page_' + model.get('pagina_grupo_pregunta')).children('.container-group').append(this.templateGroup( attributes ));

           this.$el.find('.group_' + model.get('codigo_grupo_pregunta_encuesta')).html(this.templateActionsGroups( { group: model.get('codigo_grupo_pregunta_encuesta') } ))
        },

        addAll: function(collection) {
            if (collection.length > 0) {
                var group = collection.at(0).toJSON();
                group.editable = true;

                this.$el.find('#group_' + group.codigo_grupo_pregunta_encuesta).html(this.templateGroup( group ));

                this.$el.find('.group_' + group.codigo_grupo_pregunta_encuesta).html(this.templateActionsGroups({ group: group.codigo_grupo_pregunta_encuesta }));
            }
        },

        onEditGroup: function(e) {
            e.preventDefault();

            var group = $(e.currentTarget).data('group');

            this.formQuestionGroup.fetch({ data: { grupo: group }, success: function(model) {

                   var modelJSON = model.models[0].toJSON();

                    if ( this.modalFormGroup instanceof Backbone.View ){
                        console.log('Ya esta instanciada modalFormGroup');
                        this.modalFormGroup.stopListening();
                        this.modalFormGroup.undelegateEvents();
                    }

                    this.modalFormGroup = new app.FormWindow({
                        model: model.models[0],
                        parameters: {
                            title: 'Actualizar grupo',
                            template: _.template( ($('#form-modal-group-tpl').html() || '') ),
                            data: {
                                codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val(),
                                group: group,
                                codigo_encuesta: modelJSON.codigo_encuesta,
                                update: true,
                            },
                        }
                    });

                    this.modalFormGroup.render();

                    console.log('Entra');
                }
            });

        },

        loadSpinner: function() {
            // console.log('Load Spinner');
        },

        responseServer: function(model, resp, opts) {
            // console.log('Response server');
        }
    });
})(jQuery, this, this.document);
